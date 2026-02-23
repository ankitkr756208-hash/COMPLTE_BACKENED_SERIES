// console.log("we are learning about the modules in node.js");


// const {sum,sub,mul,divd}=require('./utils');/
import {sum,sub,mul,divd} from './utils.js';

console.log("The sum of 5 and 3 is: ", sum(5,3));
console.log("The difference between 5 and 3 is: ", sub(5,3));
console.log("The product of 5 and 3 is: ", mul(5,3));
console.log("The division of 6 by 3 is: ", divd(6,3));
