namespace App

open Feliz
open Feliz.Router
open NGo.Common
open NGo.Common.ViewState


type BoardComponents =
    static member StoneColors = [| "black"; "white" |]
    static member Cell(cell: CellView) =
        match cell with
        | CellView.Empty -> Svg.rect []
        | CellView.Bounce -> Svg.rect []
        | CellView.StoneView (Stone s, kind) ->
            Svg.circle [
                svg.custom("vectorEffect", "non-scaling-stroke")
                svg.cx 0.5
                svg.cy 0.5
                svg.r (if kind = StoneView.Captured then 0.3 else 0.4)
                svg.fillOpacity (
                    match kind with
                    | StoneView.Pending -> 0.75
                    | StoneView.Captured -> 0.5
                    | _ -> 1.0)
                svg.stroke (
                    match kind with
                    | StoneView.LastPlayed -> "yellow"
                    | StoneView.Pending -> "cyan"
                    | _ -> "none")
                svg.strokeWidth 2
                svg.fill $"url(#bg_%i{s})"
            ]

    static member GradientDefs =
        let colors = [
            "#332222", "#000000"
            "#FFFFFF", "#BBBBBB"
            "#77EEEE", "#44BBBB"
            "#FFFF88", "#BBBB44"
            "#FF88FF", "#BB44BB"
        ]
        let stop (offset: float) color = Svg.stop [ svg.offset offset; svg.stopColor color ]
        [
            for (index, (light, dark)) in List.zip [0..colors.Length] colors ->
                Svg.radialGradient [
                        svg.id $"bg_%i{index}"
                        svg.cx 0.4
                        svg.cy 0.4
                        svg.r 0.5
                        svg.children [
                            stop 0.0 light
                            stop 1.0 dark
                        ]
                    ]
        ]
    
    [<ReactComponent>]
    static member Board (board: Board, cells: Map<Point, CellView>, onClick: Point -> unit) =
        let lineThickness = 0.05
        let starSize = 0.1
        let pxPerCell = 40
        
        Svg.svg [
            svg.width (board.size.X * pxPerCell)
            svg.height (board.size.Y * pxPerCell)
            svg.viewBox (0, 0, board.size.X, board.size.Y)
            svg.children [
                Svg.defs BoardComponents.GradientDefs
                Svg.g [
                    // Background elements
                    yield Svg.rect [
                        svg.x 0
                        svg.y 0
                        svg.width board.size.X
                        svg.height board.size.Y
                        svg.fill "#342222"
                    ]
                    for i in 0..board.size.X ->
                        Svg.rect [
                            svg.x (0.5 + float i - lineThickness/2.0)
                            svg.y (0.5)
                            svg.width (lineThickness)
                            svg.height(float board.size.Y - 1.0)
                            svg.fill "black"
                        ]
                    for i in 0..board.size.Y ->
                        Svg.rect [
                            svg.x (0.5)
                            svg.y (0.5 + float i - lineThickness/2.0)
                            svg.width (float board.size.X - 1.0)
                            svg.height (lineThickness)
                            svg.fill "black"
                        ]
                    for star in board.starPoints ->
                        Svg.circle [
                            svg.cx (0.5 + float star.X)
                            svg.cy (0.5 + float star.Y)
                            svg.r (starSize)
                            svg.fill "black"
                        ]
                ]
                Svg.g [
                    for cell in cells ->
                        let pt = cell.Key
                        let view = cell.Value
                        Svg.g [
                            svg.transform.translate (pt.X, pt.Y)
                            svg.children [ BoardComponents.Cell view ]
                        ]
                ]
                Svg.g [
                    // Clickers
                    for (x, y) in List.allPairs [0..board.size.X-1] [0..board.size.Y-1] ->
                        Svg.rect [
                            svg.x x
                            svg.y y
                            svg.width 1
                            svg.height 1
                            svg.fill "transparent"
                            svg.onClick (fun _ -> onClick (Point(x, y)))
                        ]
                ]
            ]
        ]