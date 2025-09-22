namespace NGo.Common

[<Struct; System.Runtime.CompilerServices.IsReadOnly>]
type Point (x: int, y: int) =
    member this.X = x
    member this.Y = y
    
    override this.ToString() =
        $"%i{this.X},%i{this.Y}"

    static member zero = Point(0, 0)
    static member unitX = Point(1, 0)
    static member unitY = Point(0, 1)
    static member create x y = Point(x, y)
    static member fromTuple (x, y) = Point(x, y)
    
    static member (+) (a: Point, b: Point) = Point(a.X + b.X, a.Y + b.Y)
    static member (-) (a: Point, b: Point) = Point(a.X - b.X, a.Y - b.Y)
    static member (*) (a: Point, s: int) = Point(a.X * s, a.Y * s)
    static member (*) (s: int, a: Point) = Point(a.X * s, a.Y * s)
    static member (/) (a: Point, s: int) = Point(a.X / s, a.Y / s)
    static member (/) (s: int, a: Point) = Point(s / a.X, s / a.Y)
    static member (~-) (a: Point) = Point(-a.X, -a.Y)
    static member (.*) (a: Point, b: Point) = a.X * b.X + a.Y * b.Y
    static member cardinals = [| Point(1, 0); Point(0, 1); Point(-1, 0); Point(0, -1) |]
    
    static member (>&) (a: Point, b: Point) = a.X > b.X && a.Y > b.Y
    static member (>=&) (a: Point, b: Point) = a.X >= b.X && a.Y >= b.Y
    static member (<&) (a: Point, b: Point) = a.X < b.X && a.Y < b.Y
    static member (<=&) (a: Point, b: Point) = a.X <= b.X && a.Y <= b.Y
    
    static member (>?) (a: Point, b: Point) = a.X > b.X || a.Y > b.Y
    static member (>=?) (a: Point, b: Point) = a.X >= b.X || a.Y >= b.Y
    static member (<?) (a: Point, b: Point) = a.X < b.X || a.Y < b.Y
    static member (<=?) (a: Point, b: Point) = a.X <= b.X || a.Y <= b.Y
    
    static member inBounds (topLeft: Point) (bottomRightEx: Point) (test: Point) =
        test >=& topLeft && test <& bottomRightEx
    
    static member manhattanLength (p: Point) = abs p.X + abs p.Y
    static member withX x (p: Point) = Point(x, p.Y)
    static member withY y (p: Point) = Point(p.X, y)
    
    static member cardinalNeighbors (p: Point) = Seq.map ((+)p) Point.cardinals |> List.ofSeq