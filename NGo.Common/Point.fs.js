import { Record } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Types.js";
import { class_type } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Reflection.js";
import { op_UnaryNegation_Int32 } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Int32.js";
import { ofSeq } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/List.js";
import { map } from "../NGo.Frontend/src/fable_modules/fable-library.4.0.1/Seq.js";

export class Point extends Record {
    "constructor"(x, y) {
        super();
        this.x = (x | 0);
        this.y = (y | 0);
    }
    toString() {
        const this$ = this;
        return `${Point__get_X(this$)},${Point__get_Y(this$)}`;
    }
}

export function Point$reflection() {
    return class_type("NGo.Common.Point", void 0, Point, class_type("System.ValueType"));
}

export function Point_$ctor_Z37302880(x, y) {
    return new Point(x, y);
}

export function Point__get_X(this$) {
    return this$.x;
}

export function Point__get_Y(this$) {
    return this$.y;
}

export function Point_get_zero() {
    return Point_$ctor_Z37302880(0, 0);
}

export function Point_get_unitX() {
    return Point_$ctor_Z37302880(1, 0);
}

export function Point_get_unitY() {
    return Point_$ctor_Z37302880(0, 1);
}

export function Point_create(x, y) {
    return Point_$ctor_Z37302880(x, y);
}

export function Point_fromTuple_Z37302880(x, y) {
    return Point_$ctor_Z37302880(x, y);
}

export function Point_op_Addition_Z5FF7E3C0(a, b) {
    return Point_$ctor_Z37302880(Point__get_X(a) + Point__get_X(b), Point__get_Y(a) + Point__get_Y(b));
}

export function Point_op_Subtraction_Z5FF7E3C0(a, b) {
    return Point_$ctor_Z37302880(Point__get_X(a) - Point__get_X(b), Point__get_Y(a) - Point__get_Y(b));
}

export function Point_op_Multiply_Z36B5FAC2(a, s) {
    return Point_$ctor_Z37302880(Point__get_X(a) * s, Point__get_Y(a) * s);
}

export function Point_op_Multiply_Z5E723102(s, a) {
    return Point_$ctor_Z37302880(Point__get_X(a) * s, Point__get_Y(a) * s);
}

export function Point_op_Division_Z36B5FAC2(a, s) {
    return Point_$ctor_Z37302880(~(~(Point__get_X(a) / s)), ~(~(Point__get_Y(a) / s)));
}

export function Point_op_Division_Z5E723102(s, a) {
    return Point_$ctor_Z37302880(~(~(s / Point__get_X(a))), ~(~(s / Point__get_Y(a))));
}

export function Point_op_UnaryNegation_Z3B0040DE(a) {
    return Point_$ctor_Z37302880(op_UnaryNegation_Int32(Point__get_X(a)), op_UnaryNegation_Int32(Point__get_Y(a)));
}

export function Point_op_DotMultiply_Z5FF7E3C0(a, b) {
    return (Point__get_X(a) * Point__get_X(b)) + (Point__get_Y(a) * Point__get_Y(b));
}

export function Point_get_cardinals() {
    return [Point_$ctor_Z37302880(1, 0), Point_$ctor_Z37302880(0, 1), Point_$ctor_Z37302880(-1, 0), Point_$ctor_Z37302880(0, -1)];
}

export function Point_op_GreaterAmp_Z5FF7E3C0(a, b) {
    if (Point__get_X(a) > Point__get_X(b)) {
        return Point__get_Y(a) > Point__get_Y(b);
    }
    else {
        return false;
    }
}

export function Point_op_GreaterEqualsAmp_Z5FF7E3C0(a, b) {
    if (Point__get_X(a) >= Point__get_X(b)) {
        return Point__get_Y(a) >= Point__get_Y(b);
    }
    else {
        return false;
    }
}

export function Point_op_LessAmp_Z5FF7E3C0(a, b) {
    if (Point__get_X(a) < Point__get_X(b)) {
        return Point__get_Y(a) < Point__get_Y(b);
    }
    else {
        return false;
    }
}

export function Point_op_LessEqualsAmp_Z5FF7E3C0(a, b) {
    if (Point__get_X(a) <= Point__get_X(b)) {
        return Point__get_Y(a) <= Point__get_Y(b);
    }
    else {
        return false;
    }
}

export function Point_op_GreaterQmark_Z5FF7E3C0(a, b) {
    if (Point__get_X(a) > Point__get_X(b)) {
        return true;
    }
    else {
        return Point__get_Y(a) > Point__get_Y(b);
    }
}

export function Point_op_GreaterEqualsQmark_Z5FF7E3C0(a, b) {
    if (Point__get_X(a) >= Point__get_X(b)) {
        return true;
    }
    else {
        return Point__get_Y(a) >= Point__get_Y(b);
    }
}

export function Point_op_LessQmark_Z5FF7E3C0(a, b) {
    if (Point__get_X(a) < Point__get_X(b)) {
        return true;
    }
    else {
        return Point__get_Y(a) < Point__get_Y(b);
    }
}

export function Point_op_LessEqualsQmark_Z5FF7E3C0(a, b) {
    if (Point__get_X(a) <= Point__get_X(b)) {
        return true;
    }
    else {
        return Point__get_Y(a) <= Point__get_Y(b);
    }
}

export function Point_inBounds(topLeft, bottomRightEx, test) {
    if (Point_op_GreaterEqualsAmp_Z5FF7E3C0(test, topLeft)) {
        return Point_op_LessAmp_Z5FF7E3C0(test, bottomRightEx);
    }
    else {
        return false;
    }
}

export function Point_manhattanLength_Z3B0040DE(p) {
    return Math.abs(Point__get_X(p)) + Math.abs(Point__get_Y(p));
}

export function Point_withX(x, p) {
    return Point_$ctor_Z37302880(x, Point__get_Y(p));
}

export function Point_withY(y, p) {
    return Point_$ctor_Z37302880(Point__get_X(p), y);
}

export function Point_cardinalNeighbors_Z3B0040DE(p) {
    return ofSeq(map((y) => Point_op_Addition_Z5FF7E3C0(p, y), Point_get_cardinals()));
}

