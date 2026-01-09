export function isMinor (age) {
    if (age <= 17){
        return true;
    } else {
        return false;
    }  
}
export function isAdult (age) {
    if (age >= 18 && age <= 59){
        return true;
    } else {
        return false;
    }  
}
export function isSeniorCitizen (age) {
    if (age >= 60){
        return true;
    } else {
        return false;
    }  
}