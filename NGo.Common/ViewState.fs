namespace NGo.Common.ViewState
open NGo.Common
open System.Runtime.CompilerServices

[<Struct; IsReadOnly>]
[<RequireQualifiedAccess>]
type StoneView =
    | Normal
    | Pending
    | LastPlayed
    | Captured
[<Struct; IsReadOnly>]
[<RequireQualifiedAccess>]
type CellView =
    | Empty
    | StoneView of Stone * StoneView
    | Bounce