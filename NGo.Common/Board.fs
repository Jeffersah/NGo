namespace NGo.Common

type Board = {
    size: Point
    starPoints: Point Set
}
with
    static member defaultBoard = {
        size = Point(19, 19)
        starPoints =
            List.allPairs [3; 9; 15] [3; 9; 15]
            |> List.map Point.fromTuple
            |> Set.ofList
    }

type BoardState = {
    board: Board
    stones: Map<Point, Stone>
    prisoners: Map<Stone, int>
}
