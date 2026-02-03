//jshint exversion:6

const express = require("express");
const bodyParser = require("body-parser");
const date = require(__dirname + "/date.js");


const app = express();
let new_items = ["Buy Food","Cook Food","Eat Food"];
let item = "";
let workList = [];

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static("public"));
// home route
app.get("/", function(req, res){
    
    let date1 = date.getDay();//get day by getDay() func 
    res.render("list", {someDay:date1, newListItem:new_items});
    
});

//route two
app.get("/results",function(req, res){

    res.send("you are on results page")
});

//route three
app.get("/work", function(req, res){
    res .render("list", {someDay:"Work",newListItem:workList} );
});


app.get("/about", function(req, res){

    res.render("about");
});


app.post("/", function(req, res){
    item = req.body.newItem;

    if(req.body.newItem === "work")
    {
        workList.push(item);
        res.redirect("/work");
    }else{
    new_items.push(item);
    res.redirect("/");
    }

});




app.listen("3000", function(){
    console.log("Server is running on port 3000");
});