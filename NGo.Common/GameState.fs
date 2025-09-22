namespace NGo.Common

type GameState = {
    current: BoardState
    mostRecentActions: Map<Stone, Action>
    turnOrder: TurnOrder
    turnNumber: int
    previous: GameState Option
}

type GameStateView = {
    current: BoardState
    mostRecentActions: Map<Stone, Action>
    turnOrder: TurnOrderView
    turnNumber: int
}

module GameState =
    let create (board: Board) (players: Stone list) (simultaneous: bool) =
        {
            current = {
                board = board
                stones = Map.empty
                prisoners = players |> List.map (fun s -> (s, 0)) |> Map.ofList
            }
            turnOrder = if simultaneous then Simultaneous { pendingActions = Map.empty; bounces = Map.empty  } else Sequential players
            turnNumber = 0
            mostRecentActions = Map.empty
            previous = None
        }
    
    let createView stone (gameState: GameState) =
        {
            current = gameState.current
            mostRecentActions = gameState.mostRecentActions
            turnOrder = TurnOrder.createView stone gameState.turnOrder
            turnNumber = gameState.turnNumber
        }