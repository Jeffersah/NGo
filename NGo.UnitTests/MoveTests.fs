module NGo.UnitTests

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
    
[<Test>]
let RejectMove_OutOfBounds () =
    let state = {
        board = Board.defaultBoard
        stones = Map.empty
        prisoners = Map.empty
    }
    let rules = GameRules.japaneseRules 19
    Assert.That(
        Logic.applyNonSimultaneousMove rules state Stone.black (Play(Point(19, 0))) = Error OutOfBounds
    )
    Assert.That(
        Logic.applyNonSimultaneousMove rules state Stone.black (Play(Point(0, 19))) = Error OutOfBounds
    )
    Assert.That(
        Logic.applyNonSimultaneousMove rules state Stone.black (Play(Point(-1, 0))) = Error OutOfBounds
    )
    Assert.That(
        Logic.applyNonSimultaneousMove rules state Stone.black (Play(Point(0, -1))) = Error OutOfBounds
    )

[<Test>]
let RejectMove_Occupied () =
    let state = {
        board = Board.defaultBoard
        stones = Map.ofList [
            (Point.zero, Stone.black)
            (Point.unitX, Stone.white)
            (Point.unitY, Stone.black)
        ]
        prisoners = Map.empty
    }
    let rules = GameRules.japaneseRules 19
    Assert.That(
        Logic.applyNonSimultaneousMove rules state Stone.black (Play(Point(0, 0))) = Error CellOccupied
    )
    Assert.That(
        Logic.applyNonSimultaneousMove rules state Stone.black (Play(Point(1, 0))) = Error CellOccupied
    )
    Assert.That(
        Logic.applyNonSimultaneousMove rules state Stone.black (Play(Point(0, 1))) = Error CellOccupied
    )

[<Test>]
let RejectMove_SuicideMove () =
    let state = {
        board = Board.defaultBoard
        stones = boardFromString """
bbbbb
.wwwb
bbbbb
.b...
bb...
ggggg
gbbbg
gb.bg
gbbbg
ggggg"""
        prisoners = Map.empty
    }
    let rules = GameRules.japaneseRules 19
    Assert.That(
        Logic.applyNonSimultaneousMove rules state Stone.white (Play(Point(0, 1))) = Error SuicideMove
    )
    Assert.That(
        Logic.applyNonSimultaneousMove rules state Stone.white (Play(Point(0, 3))) = Error SuicideMove
    )
    Assert.That(
        (Logic.applyNonSimultaneousMove rules state Stone.white (Play(Point(2, 7)))).IsOk
    )