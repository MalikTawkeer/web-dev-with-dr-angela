//first node js program

var sh = require("superheroes");
var sv = require("supervillains");
var dt = require("./myFirstModule");
//copy the contents of source file into destionation
console.log("super hero is :- "+sh.random());

console.log("super villan is :- "+sv.random());

console.log(dt.getDate());