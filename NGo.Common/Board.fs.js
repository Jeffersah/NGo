import { Record } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Types.js";
import { Point_fromTuple_Z37302880, Point_$ctor_Z37302880, Point$reflection } from "./Point.fs.js";
import { int32_type, record_type, class_type } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Reflection.js";
import { ofList } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Set.js";
import { ofArray, allPairs, map } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/List.js";
import { compare } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Util.js";
import { Stone$reflection } from "./Stone.fs.js";

export class Board extends Record {
    "constructor"(size, starPoints) {
        super();
        this.size = size;
        this.starPoints = starPoints;
    }
}

export function Board$reflection() {
    return record_type("NGo.Common.Board", [], Board, () => [["size", Point$reflection()], ["starPoints", class_type("Microsoft.FSharp.Collections.FSharpSet`1", [Point$reflection()])]]);
}

export function Board_get_defaultBoard() {
    return new Board(Point_$ctor_Z37302880(19, 19), ofList(map((tupledArg) => Point_fromTuple_Z37302880(tupledArg[0], tupledArg[1]), allPairs(ofArray([3, 9, 15]), ofArray([3, 9, 15]))), {
        Compare: compare,
    }));
}

export class BoardState extends Record {
    "constructor"(board, stones, prisoners) {
        super();
        this.board = board;
        this.stones = stones;
        this.prisoners = prisoners;
    }
}

export function BoardState$reflection() {
    return record_type("NGo.Common.BoardState", [], BoardState, () => [["board", Board$reflection()], ["stones", class_type("Microsoft.FSharp.Collections.FSharpMap`2", [Point$reflection(), Stone$reflection()])], ["prisoners", class_type("Microsoft.FSharp.Collections.FSharpMap`2", [Stone$reflection(), int32_type])]]);
}

