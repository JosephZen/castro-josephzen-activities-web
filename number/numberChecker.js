export function isNegative (digit){
    if (-1 >= digit){
        return true;
    } else {
        return false;
    }
}
export function isZero (digit){
    if (0 == digit){
        return true;
    } else {
        return false;
    }
}
export function isPositive (digit){
    if (1 >= digit){
        return true;
    } else {
        return false;
    }
}
export function isOdd (digit){
    if (digit % 2 !== 0){
        return true;
    } else {
        return false;
    }
}
export function isEven (digit){
    if (digit % 2 === 0){
        return true;
    } else {
        return false;
    }
}