namespace NGo.Common


type Simultaneous = {
    pendingActions: Map<Stone, Action>
    bounces: Map<Point, Stone Set>
}

type SimultaneousView = {
    pendingAction: Action Option
    bounces: Point Set
}

type TurnOrderT<'simo> =
    | Sequential of Stone list
    | Simultaneous of 'simo
    
type TurnOrder = Simultaneous TurnOrderT
type TurnOrderView = SimultaneousView TurnOrderT

module Simultaneous =
    let createView stone { pendingActions = actions; bounces = bounces } =
        let myBounces =
            bounces
            |> Map.filter (fun _ -> Set.contains stone)
            |> Map.keys
            |> Set.ofSeq
        {
            pendingAction = Map.tryFind stone actions
            bounces = myBounces
        }

module TurnOrder =
    let inline mapView fn =
        function
        | Sequential list -> Sequential list
        | Simultaneous x -> Simultaneous (fn x)
        
    let createView stone = mapView stone