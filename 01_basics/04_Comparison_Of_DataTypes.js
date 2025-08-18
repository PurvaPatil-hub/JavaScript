
console.log(2 > 1);
console.log(2 >= 1);
console.log(2 < 1);
console.log(2 <= 1);
console.log(2 == 1);
console.log(2 != 1);

console.log("2" > 4); // comparison of diff datatypes is not aaplicable.
console.log("02" > 4);

console.log(null > 0); //false     /*** js converted null to 0 & performed comparion***/
console.log(null == 0); //false
console.log(null >= 0); //true

console.log(undefined == 0); //false
console.log(undefined > 0); //false
console.log(undefined < 0); //false

//  ===(Strict Check)  

console.log(2 === "2");
