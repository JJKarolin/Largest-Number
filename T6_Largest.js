// console.log("\n"+"Largest 2 Numbers");
// var a = 20,b = 14,large;
// console.log("a = " + a + "; " + " b = " + b + ";");
// large = (a > b) ? a : b;
// console.log("Largest Number Between " + a + " and " + b + " is " + large);

console.log("\n"+"Largest 3 Numbers");
var a = 50,b = 40,c = 30, large1;
console.log("a = " + a + "; " + " b = " + b + "; " + "c = " + c + "; ");
large1 = (a > b) ? (a > c ? a : c) : (b > c ? b : c);
console.log("Largest Number Between " + a + ", " + b + "and " + c + " is " + large1);


console.log("\n"+"Largest 4 Numbers");
var a = 60,b = 40,c = 30,d = 10,large3;
console.log("a = " + a + "; " + " b = " + b + "; " + "c = " + c + "; " + "d = " + d + ";");
large3 = (a > b && a > c && a > d) ? a : ((b > c && b > d) ? b : (c > d ? c : d));
console.log("Largest Number between " + a + ", " + b + ", " + c + ", " + d + " is " + large3 + ".");