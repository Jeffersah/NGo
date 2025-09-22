import { Union, Record } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Types.js";
import { Action$reflection, Stone$reflection } from "./Stone.fs.js";
import { union_type, list_type, option_type, record_type, class_type } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Reflection.js";
import { Point$reflection } from "./Point.fs.js";
import { contains, ofSeq } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Set.js";
import { tryFind, filter, keys } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Map.js";
import { compare } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Util.js";

export class Simultaneous extends Record {
    "constructor"(pendingActions, bounces) {
        super();
        this.pendingActions = pendingActions;
        this.bounces = bounces;
    }
}

export function Simultaneous$reflection() {
    return record_type("NGo.Common.Simultaneous", [], Simultaneous, () => [["pendingActions", class_type("Microsoft.FSharp.Collections.FSharpMap`2", [Stone$reflection(), Action$reflection()])], ["bounces", class_type("Microsoft.FSharp.Collections.FSharpMap`2", [Point$reflection(), class_type("Microsoft.FSharp.Collections.FSharpSet`1", [Stone$reflection()])])]]);
}

export class SimultaneousView extends Record {
    "constructor"(pendingAction, bounces) {
        super();
        this.pendingAction = pendingAction;
        this.bounces = bounces;
    }
}

export function SimultaneousView$reflection() {
    return record_type("NGo.Common.SimultaneousView", [], SimultaneousView, () => [["pendingAction", option_type(Action$reflection())], ["bounces", class_type("Microsoft.FSharp.Collections.FSharpSet`1", [Point$reflection()])]]);
}

export class TurnOrderT$1 extends Union {
    "constructor"(tag, fields) {
        super();
        this.tag = tag;
        this.fields = fields;
    }
    cases() {
        return ["Sequential", "Simultaneous"];
    }
}

export function TurnOrderT$1$reflection(gen0) {
    return union_type("NGo.Common.TurnOrderT`1", [gen0], TurnOrderT$1, () => [[["Item", list_type(Stone$reflection())]], [["Item", gen0]]]);
}

export function SimultaneousModule_createView(stone, _arg) {
    const bounces = _arg.bounces;
    const actions = _arg.pendingActions;
    const myBounces = ofSeq(keys(filter((_arg_1, set$) => contains(stone, set$), bounces)), {
        Compare: compare,
    });
    return new SimultaneousView(tryFind(stone, actions), myBounces);
}

export function TurnOrderModule_createView(stone) {
    return (_arg) => {
        const _arg_1 = _arg;
        if (_arg_1.tag === 1) {
            const x = _arg_1.fields[0];
            return new TurnOrderT$1(1, [stone(x)]);
        }
        else {
            const list = _arg_1.fields[0];
            return new TurnOrderT$1(0, [list]);
        }
    };
}

