export const ageChecker = (age) => {
    if (age <= 18){
        return "Minor";
    } else if (age >= 19 && age <= 59){
        return "Adult";
    }
    else {
        return "Senior Citizen";
    }
}