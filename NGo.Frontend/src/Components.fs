namespace App

open Feliz
open Feliz.Router
open NGo.Common

type Components =
    /// <summary>
    /// The simplest possible React component.
    /// Shows a header with the text Hello World
    /// </summary>
    [<ReactComponent>]
    static member HelloWorld() = Html.h1 "Hello World"

    /// <summary>
    /// A stateful React component that maintains a counter
    /// </summary>
    [<ReactComponent>]
    static member Counter() =
        let (count, setCount) = React.useState(0)
        Html.div [
            Html.h1 count
            Html.button [
                prop.onClick (fun _ -> setCount(count + 1))
                prop.text "Increment"
            ]
        ]

    /// <summary>
    /// A React component that uses Feliz.Router
    /// to determine what to show based on the current URL
    /// </summary>
    [<ReactComponent>]
    static member Router() =
        let (currentUrl, updateUrl) = React.useState(Router.currentUrl())
        React.router [
            router.onUrlChanged updateUrl
            router.children [
                match currentUrl with
                | [ ] -> Html.h1 "Index"
                | [ "hello" ] -> Components.HelloWorld()
                | [ "counter" ] -> Components.Counter()
                | otherwise -> Html.h1 "Not found"
            ]
        ]
        
    static member RandomCells(size: Point) =
        let rand = System.Random()
        let foldCell cells (x, y) =
            let pt = Point(x, y)
            let content =
                let randStone = rand.Next(4) |> Stone
                match rand.Next(10) with
                | 0 -> NGo.Common.ViewState.CellView.Bounce
                | 1
                | 2 -> NGo.Common.ViewState.CellView.StoneView (randStone, NGo.Common.ViewState.StoneView.Normal)
                | 3 -> NGo.Common.ViewState.CellView.StoneView (randStone, NGo.Common.ViewState.StoneView.Captured)
                | 4 -> NGo.Common.ViewState.CellView.StoneView (randStone, NGo.Common.ViewState.StoneView.Pending)
                | 5 -> NGo.Common.ViewState.CellView.StoneView (randStone, NGo.Common.ViewState.StoneView.LastPlayed)
                | _ -> NGo.Common.ViewState.CellView.Empty
            
            Map.add pt content cells
        
        List.allPairs [0..size.X-1] [0..size.Y-1]
        |> List.fold foldCell Map.empty
        
    static member Main() =
        let demoBoard = Board.defaultBoard
        let cells = Components.RandomCells(demoBoard.size)
        
        BoardComponents.Board (demoBoard, cells, ignore)