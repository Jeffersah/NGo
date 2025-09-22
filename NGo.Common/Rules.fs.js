import { Record, Union } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Types.js";
import { record_type, class_type, float32_type, option_type, int32_type, union_type } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Reflection.js";
import { Stone, Stone_get_white, Stone$reflection } from "./Stone.fs.js";
import { empty, ofList } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Map.js";
import { map, singleton } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/List.js";
import { compare } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Util.js";
import { toList } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Seq.js";
import { rangeDouble } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Range.js";

export class PrisonerPointDistribution extends Union {
    "constructor"(tag, fields) {
        super();
        this.tag = tag;
        this.fields = fields;
    }
    cases() {
        return ["NoPrisonerPoints", "NegativeForDefender", "LargestAttacker", "DistributeWeighted", "DistributeEvenly"];
    }
}

export function PrisonerPointDistribution$reflection() {
    return union_type("NGo.Common.PrisonerPointDistribution", [], PrisonerPointDistribution, () => [[], [], [], [], []]);
}

export class SimoBounceRules extends Union {
    "constructor"(tag, fields) {
        super();
        this.tag = tag;
        this.fields = fields;
    }
    cases() {
        return ["BothPlayersBounce", "LargePlaysSmallBounces", "LargePlaysSmallIsCaptured"];
    }
}

export function SimoBounceRules$reflection() {
    return union_type("NGo.Common.SimoBounceRules", [], SimoBounceRules, () => [[], [], []]);
}

export class KoRules extends Union {
    "constructor"(tag, fields) {
        super();
        this.tag = tag;
        this.fields = fields;
    }
    cases() {
        return ["NoKo", "LastStateOnly", "AnyPreviousState"];
    }
}

export function KoRules$reflection() {
    return union_type("NGo.Common.KoRules", [], KoRules, () => [[], [], []]);
}

export class GameRules extends Record {
    "constructor"(playerCount, prisonerPoints, simultaneous, ko, boardSize, komi) {
        super();
        this.playerCount = (playerCount | 0);
        this.prisonerPoints = prisonerPoints;
        this.simultaneous = simultaneous;
        this.ko = ko;
        this.boardSize = (boardSize | 0);
        this.komi = komi;
    }
}

export function GameRules$reflection() {
    return record_type("NGo.Common.GameRules", [], GameRules, () => [["playerCount", int32_type], ["prisonerPoints", PrisonerPointDistribution$reflection()], ["simultaneous", option_type(SimoBounceRules$reflection())], ["ko", KoRules$reflection()], ["boardSize", int32_type], ["komi", class_type("Microsoft.FSharp.Collections.FSharpMap`2", [Stone$reflection(), float32_type])]]);
}

export function GameRulesModule_japaneseRules(boardSize) {
    return new GameRules(2, new PrisonerPointDistribution(2, []), void 0, new KoRules(2, []), boardSize, ofList(singleton([Stone_get_white(), 7.5]), {
        Compare: compare,
    }));
}

export function GameRulesModule_chineseRules(boardSize) {
    return new GameRules(2, new PrisonerPointDistribution(0, []), void 0, new KoRules(2, []), boardSize, ofList(singleton([Stone_get_white(), 7.5]), {
        Compare: compare,
    }));
}

export function GameRulesModule_simpleSequentialRules(boardSize, playerCount) {
    return new GameRules(playerCount, new PrisonerPointDistribution(1, []), void 0, new KoRules(2, []), boardSize, empty({
        Compare: compare,
    }));
}

export function GameRulesModule_komiSequentialRules(boardSize, playerCount) {
    return new GameRules(playerCount, new PrisonerPointDistribution(1, []), void 0, new KoRules(2, []), boardSize, ofList(map((i) => [new Stone(0, [i]), 7.5 * i], toList(rangeDouble(1, 1, playerCount - 1))), {
        Compare: compare,
    }));
}

export function GameRulesModule_simpleSimoRules(boardSize, playerCount) {
    return new GameRules(playerCount, new PrisonerPointDistribution(1, []), new SimoBounceRules(0, []), new KoRules(0, []), boardSize, empty({
        Compare: compare,
    }));
}

export function GameRulesModule_aggroSimoRules(boardSize, playerCount) {
    return new GameRules(playerCount, new PrisonerPointDistribution(3, []), new SimoBounceRules(1, []), new KoRules(0, []), boardSize, empty({
        Compare: compare,
    }));
}

export function GameRulesModule_veryAggroSimoRules(boardSize, playerCount) {
    return new GameRules(playerCount, new PrisonerPointDistribution(2, []), new SimoBounceRules(2, []), new KoRules(0, []), boardSize, empty({
        Compare: compare,
    }));
}

