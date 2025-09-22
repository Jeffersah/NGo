namespace NGo.Common

type MoveError =
    | NotYourTurn
    | CellOccupied
    | OutOfBounds
    | Ko
    | SuicideMove
