import { Record } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Types.js";
import { Stone$reflection } from "./Stone.fs.js";
import { Point_get_zero, Point_op_LessQmark_Z5FF7E3C0, Point_op_GreaterEqualsQmark_Z5FF7E3C0, Point_cardinalNeighbors_Z3B0040DE, Point$reflection } from "./Point.fs.js";
import { record_type, class_type, int32_type, option_type, list_type } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Reflection.js";
import { contains as contains_1, exists, sumBy, choose as choose_1, item, takeWhile, map as map_4, length, fold, partition, empty as empty_1, cons, ofSeq, singleton, append, head, tail, isEmpty } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/List.js";
import { ofList, toList, intersect, isEmpty as isEmpty_1, union, empty, add, contains } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Set.js";
import { add as add_1, toList as toList_1, toSeq, remove, empty as empty_2, change, tryFind } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Map.js";
import { safeHash, min, comparePrimitives, compare, equals } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Util.js";
import { sortBy, choose, sortByDescending, collect } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Seq.js";
import { map as map_3, defaultArg } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Option.js";
import { op_UnaryNegation_Int32 } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Int32.js";
import { FSharpResult$2 } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Choice.js";
import { MoveError } from "./MoveError.fs.js";
import { BoardState } from "./Board.fs.js";

export class CaptureInfo extends Record {
    "constructor"(team, points, surroundings) {
        super();
        this.team = team;
        this.points = points;
        this.surroundings = surroundings;
    }
}

export function CaptureInfo$reflection() {
    return record_type("NGo.Common.Logic.CaptureInfo", [], CaptureInfo, () => [["team", Stone$reflection()], ["points", list_type(Point$reflection())], ["surroundings", class_type("Microsoft.FSharp.Collections.FSharpMap`2", [option_type(Stone$reflection()), int32_type])]]);
}

export function expandGroup(stones, pt) {
    const expandGroup_1 = (color_mut, openSet_mut, group_mut, neighbors_mut) => {
        let xs, x, stone;
        expandGroup_1:
        while (true) {
            const color = color_mut, openSet = openSet_mut, group = group_mut, neighbors = neighbors_mut;
            if (!isEmpty(openSet)) {
                if ((xs = tail(openSet), (x = head(openSet), contains(x, group) ? true : contains(x, neighbors)))) {
                    const x_1 = head(openSet);
                    const xs_1 = tail(openSet);
                    color_mut = color;
                    openSet_mut = xs_1;
                    group_mut = group;
                    neighbors_mut = neighbors;
                    continue expandGroup_1;
                }
                else {
                    const x_2 = head(openSet);
                    const xs_2 = tail(openSet);
                    const matchValue = tryFind(x_2, stones);
                    if (matchValue != null) {
                        if ((stone = matchValue, !equals(stone, color))) {
                            const stone_1 = matchValue;
                            color_mut = color;
                            openSet_mut = xs_2;
                            group_mut = group;
                            neighbors_mut = add(x_2, neighbors);
                            continue expandGroup_1;
                        }
                        else {
                            const adj = Point_cardinalNeighbors_Z3B0040DE(x_2);
                            color_mut = color;
                            openSet_mut = append(adj, xs_2);
                            group_mut = add(x_2, group);
                            neighbors_mut = neighbors;
                            continue expandGroup_1;
                        }
                    }
                    else {
                        color_mut = color;
                        openSet_mut = xs_2;
                        group_mut = group;
                        neighbors_mut = add(x_2, neighbors);
                        continue expandGroup_1;
                    }
                }
            }
            else {
                return [color, group, neighbors];
            }
            break;
        }
    };
    const matchValue_1 = tryFind(pt, stones);
    if (matchValue_1 != null) {
        const stone_2 = matchValue_1;
        return expandGroup_1(stone_2, singleton(pt), empty({
            Compare: compare,
        }), empty({
            Compare: compare,
        }));
    }
    else {
        return void 0;
    }
}

export function resolveCaptures(size, stones, plays) {
    const affectedCoords = ofSeq(collect((pt) => cons(pt, Point_cardinalNeighbors_Z3B0040DE(pt)), plays));
    let affectedGroups;
    const getGroups = (groups_mut, allPtsSoFar_mut, points_mut) => {
        let xs, x;
        getGroups:
        while (true) {
            const groups = groups_mut, allPtsSoFar = allPtsSoFar_mut, points = points_mut;
            if (!isEmpty(points)) {
                if ((xs = tail(points), (x = head(points), contains(x, allPtsSoFar)))) {
                    const x_1 = head(points);
                    const xs_1 = tail(points);
                    groups_mut = groups;
                    allPtsSoFar_mut = allPtsSoFar;
                    points_mut = xs_1;
                    continue getGroups;
                }
                else {
                    const x_2 = head(points);
                    const xs_2 = tail(points);
                    const matchValue = expandGroup(stones, x_2);
                    if (matchValue != null) {
                        const points_1 = matchValue[1];
                        const neighbors = matchValue[2];
                        const color = matchValue[0];
                        groups_mut = cons([color, points_1, neighbors], groups);
                        allPtsSoFar_mut = union(allPtsSoFar, points_1);
                        points_mut = xs_2;
                        continue getGroups;
                    }
                    else {
                        groups_mut = groups;
                        allPtsSoFar_mut = allPtsSoFar;
                        points_mut = xs_2;
                        continue getGroups;
                    }
                }
            }
            else {
                return groups;
            }
            break;
        }
    };
    affectedGroups = getGroups(empty_1(), empty({
        Compare: compare,
    }), affectedCoords);
    const patternInput = partition((tupledArg) => {
        const points_2 = tupledArg[1];
        return isEmpty_1(intersect(points_2, plays));
    }, affectedGroups);
    const passive = patternInput[0];
    const active = patternInput[1];
    const tryGetCaptureInfo = (stones_1, _arg_2) => {
        const points_3 = _arg_2[1];
        const neighbors_1 = _arg_2[2];
        const color_1 = _arg_2[0];
        const increment = (key, map) => change(key, (arg_2) => (1 + defaultArg(arg_2, 0)), map);
        const evalSurroundings = (neighbors_2_mut, surrounded_mut) => {
            let xs_3, x_5, stone;
            evalSurroundings:
            while (true) {
                const neighbors_2 = neighbors_2_mut, surrounded = surrounded_mut;
                if (!isEmpty(neighbors_2)) {
                    if ((xs_3 = tail(neighbors_2), (x_5 = head(neighbors_2), Point_op_GreaterEqualsQmark_Z5FF7E3C0(x_5, size) ? true : Point_op_LessQmark_Z5FF7E3C0(x_5, Point_get_zero())))) {
                        const x_6 = head(neighbors_2);
                        const xs_4 = tail(neighbors_2);
                        neighbors_2_mut = xs_4;
                        surrounded_mut = increment(void 0, surrounded);
                        continue evalSurroundings;
                    }
                    else {
                        const x_7 = head(neighbors_2);
                        const xs_5 = tail(neighbors_2);
                        const matchValue_1 = tryFind(x_7, stones_1);
                        if (matchValue_1 != null) {
                            if ((stone = matchValue_1, equals(stone, color_1))) {
                                const stone_1 = matchValue_1;
                                return void 0;
                            }
                            else {
                                const neighbor = matchValue_1;
                                neighbors_2_mut = xs_5;
                                surrounded_mut = increment(neighbor, surrounded);
                                continue evalSurroundings;
                            }
                        }
                        else {
                            return void 0;
                        }
                    }
                }
                else {
                    return surrounded;
                }
                break;
            }
        };
        const matchValue_2 = evalSurroundings(toList(neighbors_1), empty_2({
            Compare: compare,
        }));
        if (matchValue_2 != null) {
            const surroundings = matchValue_2;
            return new CaptureInfo(color_1, toList(points_3), surroundings);
        }
        else {
            return void 0;
        }
    };
    const applyCaptures = (stones_2_mut, newStones_mut, groups_1_mut, captures_mut) => {
        applyCaptures:
        while (true) {
            const stones_2 = stones_2_mut, newStones = newStones_mut, groups_1 = groups_1_mut, captures = captures_mut;
            if (!isEmpty(groups_1)) {
                const gs = tail(groups_1);
                const group = head(groups_1);
                const matchValue_3 = tryGetCaptureInfo(stones_2, group);
                if (matchValue_3 != null) {
                    const cap = matchValue_3;
                    const newStones_1 = fold((state, pt_1) => remove(pt_1, state), newStones, cap.points);
                    stones_2_mut = stones_2;
                    newStones_mut = newStones_1;
                    groups_1_mut = gs;
                    captures_mut = cons(cap, captures);
                    continue applyCaptures;
                }
                else {
                    stones_2_mut = stones_2;
                    newStones_mut = newStones;
                    groups_1_mut = gs;
                    captures_mut = captures;
                    continue applyCaptures;
                }
            }
            else {
                return [captures, newStones];
            }
            break;
        }
    };
    const patternInput_1 = applyCaptures(stones, stones, passive, empty_1());
    const passives = patternInput_1[0];
    const newStones_2 = patternInput_1[1];
    const patternInput_2 = applyCaptures(newStones_2, newStones_2, active, passives);
    const finalStones = patternInput_2[1];
    const finalCaps = patternInput_2[0];
    return [finalCaps, finalStones];
}

export function distributePoints(rules, points, capture) {
    const addPoints = (stone, amount, table) => change(stone, (arg_2) => (amount + defaultArg(arg_2, 0)), table);
    const distributeEven = (stones, amount_1, map) => {
        if (isEmpty(stones)) {
            return map;
        }
        else {
            const eachGets = (~(~Math.ceil(amount_1 / length(stones)))) | 0;
            return fold((map_1, s) => addPoints(s, eachGets, map_1), map, stones);
        }
    };
    const totalPts = length(capture.points) | 0;
    switch (rules.tag) {
        case 1: {
            return addPoints(capture.team, op_UnaryNegation_Int32(totalPts), points);
        }
        case 2: {
            const sorted = ofSeq(sortByDescending((tuple) => tuple[1], choose((tupledArg) => {
                const stoneMaybe = tupledArg[0];
                const count = tupledArg[1] | 0;
                return map_3((s_1) => [s_1, count], stoneMaybe);
            }, toSeq(capture.surroundings)), {
                Compare: comparePrimitives,
            }));
            const shouldGetPoints = map_4((tuple_1) => tuple_1[0], takeWhile((tupledArg_1) => {
                const stone_1 = tupledArg_1[0];
                const i = tupledArg_1[1] | 0;
                return i === item(0, sorted)[1];
            }, sorted));
            return distributeEven(shouldGetPoints, totalPts, points);
        }
        case 4: {
            const shouldGetPoints_1 = choose_1((tuple_2) => tuple_2[0], toList_1(capture.surroundings));
            return distributeEven(shouldGetPoints_1, totalPts, points);
        }
        case 3: {
            const sorted_1 = ofSeq(sortBy((tuple_3) => tuple_3[1], choose((tupledArg_2) => {
                const stoneMaybe_1 = tupledArg_2[0];
                const count_1 = tupledArg_2[1] | 0;
                return map_3((s_2) => [s_2, count_1], stoneMaybe_1);
            }, toSeq(capture.surroundings)), {
                Compare: comparePrimitives,
            }));
            const totalLibertiesCovered = sumBy((tuple_4) => tuple_4[1], sorted_1, {
                GetZero: () => 0,
                Add: (x_2, y_3) => (x_2 + y_3),
            }) | 0;
            return fold((tupledArg_3, tupledArg_4) => {
                const pointsLeft = tupledArg_3[0] | 0;
                const map_2 = tupledArg_3[1];
                const stone_2 = tupledArg_4[0];
                const count_2 = tupledArg_4[1] | 0;
                const weight = count_2 / totalLibertiesCovered;
                const pts = (~(~Math.ceil(weight * totalPts))) | 0;
                const actualPts = min(comparePrimitives, pointsLeft, pts) | 0;
                return [pointsLeft - actualPts, addPoints(stone_2, actualPts, map_2)];
            }, [totalPts, points], sorted_1)[1];
        }
        default: {
            return points;
        }
    }
}

export function applyNonSimultaneousMove(rules, board, player, action) {
    if (action.tag === 0) {
        const point = action.fields[0];
        if (Point_op_LessQmark_Z5FF7E3C0(point, Point_get_zero()) ? true : Point_op_GreaterEqualsQmark_Z5FF7E3C0(point, board.board.size)) {
            return new FSharpResult$2(1, [new MoveError(2, [])]);
        }
        else {
            const matchValue = tryFind(point, board.stones);
            if (matchValue == null) {
                const patternInput = resolveCaptures(board.board.size, add_1(point, player, board.stones), ofList(singleton(point), {
                    Compare: compare,
                }));
                const stones = patternInput[1];
                const captures = patternInput[0];
                if (exists((capture) => contains_1(point, capture.points, {
                    Equals: equals,
                    GetHashCode: safeHash,
                }), captures)) {
                    return new FSharpResult$2(1, [new MoveError(4, [])]);
                }
                else {
                    const prisoners = fold((points, capture_1) => distributePoints(rules.prisonerPoints, points, capture_1), board.prisoners, captures);
                    return new FSharpResult$2(0, [new BoardState(board.board, stones, prisoners)]);
                }
            }
            else {
                return new FSharpResult$2(1, [new MoveError(1, [])]);
            }
        }
    }
    else {
        return new FSharpResult$2(0, [board]);
    }
}

