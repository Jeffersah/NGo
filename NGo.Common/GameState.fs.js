import { Record } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Types.js";
import { BoardState, BoardState$reflection } from "./Board.fs.js";
import { Action$reflection, Stone$reflection } from "./Stone.fs.js";
import { record_type, option_type, int32_type, class_type } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Reflection.js";
import { TurnOrderModule_createView, Simultaneous, TurnOrderT$1, SimultaneousView$reflection, TurnOrderT$1$reflection, Simultaneous$reflection } from "./TurnOrder.fs.js";
import { ofList, empty } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Map.js";
import { compare } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Util.js";
import { map } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/List.js";

export class GameState extends Record {
    "constructor"(current, mostRecentActions, turnOrder, turnNumber, previous) {
        super();
        this.current = current;
        this.mostRecentActions = mostRecentActions;
        this.turnOrder = turnOrder;
        this.turnNumber = (turnNumber | 0);
        this.previous = previous;
    }
}

export function GameState$reflection() {
    return record_type("NGo.Common.GameState", [], GameState, () => [["current", BoardState$reflection()], ["mostRecentActions", class_type("Microsoft.FSharp.Collections.FSharpMap`2", [Stone$reflection(), Action$reflection()])], ["turnOrder", TurnOrderT$1$reflection(Simultaneous$reflection())], ["turnNumber", int32_type], ["previous", option_type(GameState$reflection())]]);
}

export class GameStateView extends Record {
    "constructor"(current, mostRecentActions, turnOrder, turnNumber) {
        super();
        this.current = current;
        this.mostRecentActions = mostRecentActions;
        this.turnOrder = turnOrder;
        this.turnNumber = (turnNumber | 0);
    }
}

export function GameStateView$reflection() {
    return record_type("NGo.Common.GameStateView", [], GameStateView, () => [["current", BoardState$reflection()], ["mostRecentActions", class_type("Microsoft.FSharp.Collections.FSharpMap`2", [Stone$reflection(), Action$reflection()])], ["turnOrder", TurnOrderT$1$reflection(SimultaneousView$reflection())], ["turnNumber", int32_type]]);
}

export function GameStateModule_create(board, players, simultaneous) {
    const current = new BoardState(board, empty({
        Compare: compare,
    }), ofList(map((s) => [s, 0], players), {
        Compare: compare,
    }));
    const turnOrder = simultaneous ? (new TurnOrderT$1(1, [new Simultaneous(empty({
        Compare: compare,
    }), empty({
        Compare: compare,
    }))])) : (new TurnOrderT$1(0, [players]));
    return new GameState(current, empty({
        Compare: compare,
    }), turnOrder, 0, void 0);
}

export function GameStateModule_createView(stone, gameState) {
    return new GameStateView(gameState.current, gameState.mostRecentActions, TurnOrderModule_createView(stone)(gameState.turnOrder), gameState.turnNumber);
}

