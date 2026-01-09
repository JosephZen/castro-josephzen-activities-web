import { isMinor,isAdult,isSeniorCitizen } from './ageChecker.js';
import { isNegative,isZero,isPositive,isOdd,isEven} from './numberChecker.js';


const age = 30;

//Age Checker
console.log("IsMinor:", isMinor(age));
console.log("IsAdult:",isAdult(age));
console.log("IsSenior:",isSeniorCitizen(age));

//Number Checker
console.log("IsNegative:",isNegative(age));
console.log("IsZero:",isZero(age));
console.log("IsPositive:",isPositive(age));
console.log("IsEven:",isEven(age));
console.log("IsOdd:",isOdd(age));