import { Union } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Types.js";
import { union_type } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Reflection.js";

export class MoveError extends Union {
    "constructor"(tag, fields) {
        super();
        this.tag = tag;
        this.fields = fields;
    }
    cases() {
        return ["NotYourTurn", "CellOccupied", "OutOfBounds", "Ko", "SuicideMove"];
    }
}

export function MoveError$reflection() {
    return union_type("NGo.Common.MoveError", [], MoveError, () => [[], [], [], [], []]);
}

