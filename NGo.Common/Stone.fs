namespace NGo.Common

[<Struct; System.Runtime.CompilerServices.IsReadOnly>]
type Stone = Stone of int
with
    static member black = Stone 0
    static member white = Stone 1
    
[<Struct; System.Runtime.CompilerServices.IsReadOnly>]
type Action =
    | Play of Point
    | Pass