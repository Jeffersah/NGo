import { Union } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Types.js";
import { union_type } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Reflection.js";
import { Stone$reflection } from "./Stone.fs.js";

export class StoneView extends Union {
    "constructor"(tag, fields) {
        super();
        this.tag = tag;
        this.fields = fields;
    }
    cases() {
        return ["Normal", "Pending", "LastPlayed", "Captured"];
    }
}

export function StoneView$reflection() {
    return union_type("NGo.Common.ViewState.StoneView", [], StoneView, () => [[], [], [], []]);
}

export class CellView extends Union {
    "constructor"(tag, fields) {
        super();
        this.tag = tag;
        this.fields = fields;
    }
    cases() {
        return ["Empty", "StoneView", "Bounce"];
    }
}

export function CellView$reflection() {
    return union_type("NGo.Common.ViewState.CellView", [], CellView, () => [[], [["Item1", Stone$reflection()], ["Item2", StoneView$reflection()]], []]);
}

