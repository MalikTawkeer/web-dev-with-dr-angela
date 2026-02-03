const express = require("express");

const app = express();
const bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: true }));


app.get("/", function (req, res) {
    res.sendFile(__dirname + "/index.html");
});

app.post("/", function (req, res) {
    var number_1 = Number(req.body.num1);
    var number_2 = Number(req.body.num2);

    var sum = number_1 + number_2;
    res.send("the sum of two numbers is:- " + sum);
});

//bmi caluclor
app.get("/bmiCalculator", function (req, res) {
    res.sendFile(__dirname + "/bmiCalculator.html");
});
app.post("/bmiCalculator", function (req, res) {
    var height = parseFloat( req.body.height);
    var weight = parseFloat(req.body.weight);
    var bmi = weight / (height * height);
    res.send("your bmi is:- " + bmi);
});



app.listen("3000", function () {
    console.log("server is running on port no. 3000");
});