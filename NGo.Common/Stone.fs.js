import { Union } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Types.js";
import { union_type, int32_type } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Reflection.js";
import { Point$reflection } from "./Point.fs.js";

export class Stone extends Union {
    "constructor"(tag, fields) {
        super();
        this.tag = tag;
        this.fields = fields;
    }
    cases() {
        return ["Stone"];
    }
}

export function Stone$reflection() {
    return union_type("NGo.Common.Stone", [], Stone, () => [[["Item", int32_type]]]);
}

export function Stone_get_black() {
    return new Stone(0, [0]);
}

export function Stone_get_white() {
    return new Stone(0, [1]);
}

export class Action extends Union {
    "constructor"(tag, fields) {
        super();
        this.tag = tag;
        this.fields = fields;
    }
    cases() {
        return ["Play", "Pass"];
    }
}

export function Action$reflection() {
    return union_type("NGo.Common.Action", [], Action, () => [[["Item", Point$reflection()]], []]);
}

