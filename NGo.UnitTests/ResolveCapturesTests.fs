module NGo.ResolveCapturesTests

open System
open NGo.Common
open NUnit.Framework

[<SetUp>]
let Setup () =
    ()
    
let boardFromString (str: string) =
    let lines =
        str.Split('\n', StringSplitOptions.RemoveEmptyEntries)
        |> Array.map (fun str -> str.Trim())
        |> List.ofArray
    let rec eachLine y (line: string) stones =
        let fold (x, stones) =
            function
            | 'b' -> (x+1, Map.add (Point.create x y) Stone.black stones)
            | 'w' -> (x+1, Map.add (Point.create x y) Stone.white stones)
            | 'c' -> (x+1, Map.add (Point.create x y) (Stone 2) stones)
            | 'g' -> (x+1, Map.add (Point.create x y) (Stone 3) stones)
            | 'y' -> (x+1, Map.add (Point.create x y) (Stone 4) stones)
            | '.' -> (x+1, stones)
            | _ -> (x, stones)
        snd <| Seq.fold fold (0, stones) line
    List.fold (fun (y, stones) line -> (y+1, eachLine y line stones)) (0, Map.empty) lines
    |> snd
   
let boardFromStringWithPlays (str: string) =
    let lines =
        str.Split('\n', StringSplitOptions.RemoveEmptyEntries)
        |> Array.map (fun str -> str.Trim())
        |> List.ofArray
    let rec eachLine y (line: string) stones plays =
        let fold (x, stones, plays) =
            function
            | 'b' -> (x+1, Map.add (Point.create x y) Stone.black stones, plays)
            | 'w' -> (x+1, Map.add (Point.create x y) Stone.white stones, plays)
            | 'c' -> (x+1, Map.add (Point.create x y) (Stone 2) stones, plays)
            | 'g' -> (x+1, Map.add (Point.create x y) (Stone 3) stones, plays)
            | 'y' -> (x+1, Map.add (Point.create x y) (Stone 4) stones, plays)
            | 'B' -> (x+1, Map.add (Point.create x y) Stone.black stones, Set.add (Point.create x y) plays)
            | 'W' -> (x+1, Map.add (Point.create x y) Stone.white stones, Set.add (Point.create x y) plays)
            | 'C' -> (x+1, Map.add (Point.create x y) (Stone 2) stones, Set.add (Point.create x y) plays)
            | 'G' -> (x+1, Map.add (Point.create x y) (Stone 3) stones, Set.add (Point.create x y) plays)
            | 'Y' -> (x+1, Map.add (Point.create x y) (Stone 4) stones, Set.add (Point.create x y) plays)
            | '.' -> (x+1, stones, plays)
            | _ -> (x, stones, plays)
        let (_, stones, plays) = Seq.fold fold (0, stones, plays) line
        stones, plays
    let _, stones, plays = List.fold (fun (y, stones, plays) line -> let s, p = eachLine y line stones plays in (y+1, s, p)) (0, Map.empty, Set.empty) lines
    stones, plays
   
let runTest board after =
    let stones, plays = boardFromStringWithPlays board
    let expect = boardFromString after
    let caps, ac = Logic.resolveCaptures (Point.create 19 19) stones plays
    caps, expect, ac
   
[<Test>]
let Capture_Simple () =
    let before = """
.b.
bwb
.B."""
    let after = """
.b.
b.b
.b."""
    let caps, expect, actual = runTest before after
    Assert.That((expect = actual), Is.True)
    

[<Test>]
let Capture_Group () =
    let before = """
.bbb.
bwwwb
.Bbb."""
    let after = """
.bbb.
b...b
.bbb."""
    let caps, expect, actual = runTest before after
    Assert.That((expect = actual), Is.True)
   
[<Test>]
let Capture_MultipleGroups () =
    let before = """
.bbbbb.
bwwBwwb
.bbbbb."""
    let after = """
.bbbbb.
b..b..b
.bbbbb."""
    let caps, expect, actual = runTest before after
    Assert.That((expect = actual), Is.True)
    
[<Test>]
let Capture_AttackerWins () =
    let before = """
wwwww
wbbbw
wBwbw
wbbbw
wwwww"""
    let after = """
wwwww
wbbbw
wb.bw
wbbbw
wwwww"""
    let caps, expect, actual = runTest before after
    Assert.That((expect = actual), Is.True)
    
[<Test>]
let Capture_AttackerWins_2 () =
    let before = """
wwwww
wbbbw
wbWbw
wbbbw
wwwww"""
    let after = """
wwwww
w...w
w.w.w
w...w
wwwww"""
    let caps, expect, actual = runTest before after
    Assert.That((expect = actual), Is.True)

[<Test>]
let Simo_AttackerWins () =
    let before = """
wwWww
wgggw
wgCgw
wgggw
wwwww"""
    let after = """
wwwww
w...w
w.c.w
w...w
wwwww"""
    let caps, expect, actual = runTest before after
    Assert.That((expect = actual), Is.True)
    

[<Test>]
let Simo_AttackerSaveSelf () =
    let before = """
wwWww
wgGgw
wgcgw
wgggw
wwwww"""
    let after = """
wwwww
wgggw
wg.gw
wgggw
wwwww"""
    let caps, expect, actual = runTest before after
    Assert.That((expect = actual), Is.True)
    
[<Test>]
let Simo_MultipleAttackers() =
    let before = """
.B.
WGC
.b."""
    let after = """
.b.
w.c
.b."""
    let caps, expect, actual = runTest before after
    Assert.That((expect = actual), Is.True)
    
[<Test>]
let Simo_MultipleAttackersBothLose() =
    let before = """
wwwwww
wgGBbw
wwwwww"""
    let after = """
wwwwww
w....w
wwwwww"""
    let caps, expect, actual = runTest before after
    Assert.That((expect = actual), Is.True)
    

[<Test>]
let Simo_AttackerSaveSelfFromActive() =
    let before = """
wwwwww
wGbBgw
wwwwww"""
    let after = """
wwwwww
w.bb.w
wwwwww"""
    let caps, expect, actual = runTest before after
    Assert.That((expect = actual), Is.True)