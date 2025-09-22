module NGo.Common.Logic

type CaptureInfo = {
    team: Stone
    points: Point list
    surroundings: Map<Stone Option, int>
}

let expandGroup (stones: Map<Point, Stone>) (pt: Point) : (Stone * Point Set * Point Set) Option =
    let rec expandGroup (color: Stone) (openSet: Point list) (group: Point Set) (neighbors: Point Set) =
        match openSet with
        | [] -> color, group, neighbors
        | x::xs when Set.contains x group || Set.contains x neighbors -> expandGroup color xs group neighbors
        | x::xs ->
            match Map.tryFind x stones with
            | None -> expandGroup color xs group (Set.add x neighbors)
            | Some stone when stone <> color -> expandGroup color xs group (Set.add x neighbors)
            | Some _ ->
                let adj = Point.cardinalNeighbors x
                expandGroup color (adj @ xs) (Set.add x group) neighbors     
    match Map.tryFind pt stones with
    | None -> None
    | Some stone -> Some(expandGroup stone [pt] Set.empty Set.empty)            

let resolveCaptures (size: Point) (stones: Map<Point, Stone>) (plays: Point Set) : CaptureInfo list * Map<Point, Stone> =
    let affectedCoords = plays |> Seq.collect (fun pt -> pt::Point.cardinalNeighbors pt) |> List.ofSeq
    let affectedGroups =
        let rec getGroups groups allPtsSoFar points =
            match points with
            | [] -> groups
            | x::xs when Set.contains x allPtsSoFar -> getGroups groups allPtsSoFar xs
            | x::xs ->
                match expandGroup stones x with
                | None -> getGroups groups allPtsSoFar xs
                | Some(color, points, neighbors) ->
                    getGroups ((color, points, neighbors)::groups) (Set.union allPtsSoFar points) xs
        getGroups [] Set.empty affectedCoords
    let passive, active =
        affectedGroups
        |> List.partition (fun (_, points, _) -> Set.intersect points plays |> Set.isEmpty)
    let tryGetCaptureInfo (stones: Map<Point, Stone>) ((color: Stone, points: Point Set, neighbors: Point Set)) =
        let increment key map = Map.change key (Option.defaultValue 0 >> (+)1 >> Some) map
        let rec evalSurroundings (neighbors: Point list) (surrounded: Map<Stone Option, int>) =
            match neighbors with
            | [] -> Some surrounded
            | x::xs when x >=? size || x <? Point.zero ->
                // x is out of bounds
                evalSurroundings xs (increment None surrounded)
            | x::xs ->
                match Map.tryFind x stones with
                | None ->
                    // Open liberty: Not surrounded
                    None
                | Some stone when stone = color ->
                    // Not surrounded also
                    None
                | Some neighbor ->
                    evalSurroundings xs (increment (Some neighbor) surrounded)
        match evalSurroundings (Set.toList neighbors) Map.empty with
        | None -> None
        | Some surroundings -> Some {
            team = color
            points = Set.toList points
            surroundings = surroundings
        }
    let rec applyCaptures stones newStones groups captures =
        match groups with
        | [] -> captures, newStones
        | group::gs ->
            match tryGetCaptureInfo stones group with
            | None -> applyCaptures stones newStones gs captures
            | Some cap ->
                let newStones =
                    List.fold (fun state pt -> Map.remove pt state) newStones cap.points
                applyCaptures stones newStones gs (cap::captures)
    let passives, newStones = applyCaptures stones stones passive []
    let finalCaps, finalStones = applyCaptures newStones newStones active passives
    finalCaps, finalStones

let distributePoints (rules: PrisonerPointDistribution) (points: Map<Stone, int>) (capture: CaptureInfo) =
    let addPoints (stone: Stone) amount = Map.change stone (Option.defaultValue 0 >> ((+) amount) >> Some) 
    let distributeEven (stones: Stone list) (amount) map =
        if List.isEmpty stones then map
        else
            let eachGets = int <| ceil (float amount / float (stones.Length))
            List.fold (fun map s -> addPoints s eachGets map) map stones
    let totalPts = capture.points.Length
    match rules with
    | NoPrisonerPoints -> points
    | NegativeForDefender -> addPoints capture.team (-totalPts) points
    | LargestAttacker ->
        let sorted =
            capture.surroundings
            |> Map.toSeq
            |> Seq.choose(fun (stoneMaybe, count) -> Option.map (fun s -> s, count) stoneMaybe)
            |> Seq.sortByDescending snd
            |> List.ofSeq
        let shouldGetPoints =
            sorted
            |> List.takeWhile (fun (stone, i) -> i = snd sorted[0])
            |> List.map fst
        distributeEven shouldGetPoints totalPts points
    | DistributeEvenly ->
        let shouldGetPoints =
            capture.surroundings
            |> Map.toList
            |> List.choose(fst)
        distributeEven shouldGetPoints totalPts points
    | DistributeWeighted ->
        let sorted =
            capture.surroundings
            |> Map.toSeq
            |> Seq.choose(fun (stoneMaybe, count) -> Option.map (fun s -> s, count) stoneMaybe)
            |> Seq.sortBy snd
            |> List.ofSeq
        let totalLibertiesCovered = sorted |> List.sumBy snd
        List.fold (fun (pointsLeft, map) (stone, count) ->
            let weight = (float count / float totalLibertiesCovered)
            let pts = int <| ceil (weight * float totalPts)
            let actualPts = min pointsLeft pts
            (pointsLeft - actualPts, addPoints stone actualPts map)
        ) (totalPts, points) sorted
        |> snd

let applyNonSimultaneousMove (rules: GameRules) (board: BoardState) (player: Stone) (action: Action) =
    match action with
    | Pass ->
        Ok board
    | Play point ->
        if point <? Point.zero || point >=? board.board.size then
            Error OutOfBounds
        else
            match Map.tryFind point board.stones with
            | Some _ -> Error CellOccupied
            | None ->
                let captures, stones = resolveCaptures board.board.size (Map.add point player board.stones) (Set.ofList [point])
                if captures |> List.exists (fun capture -> List.contains point capture.points) then
                    Error SuicideMove
                else
                    let prisoners =
                        List.fold (distributePoints rules.prisonerPoints) board.prisoners captures
                    Ok {
                        board with
                            stones = stones
                            prisoners = prisoners
                    }