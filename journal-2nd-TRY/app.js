const express = require("express");
const bodyparser = require("body-parser");
const _ = require("lodash");
const ejs = require("ejs")

const app = express();
app.set("view engine", "ejs");
app.use(bodyparser.urlencoded({ extended: true }));
app.use(express.static("public")); //used when css is sent to browser to style it

var homeDes = "this is all about home page this page contains informaiton about what this page does."
var aboutDes = "this website is all about creation of new ideas and implement in real life";
const contactDes = "this page is contact page";
const posts = [];

app.get("/", function(req, res){
    console.log("yep");
    res.render("home",{homedescription : homeDes, posts:posts});
});

app.get("/about",function(req, res){
    res.render("about",{aboutdescription:aboutDes })
});

app.get("/contact", function(req, res){
    res.render("contact", {contactDescription : contactDes });
});

app.get("/compose", function(req, res){
    res.render("compose");
})

app.post("/compose", function(req, res){
    var post = {
        title: req.body.title,
        content: req.body.post
    };
    posts.push(post);
    res.redirect("/");
});


app.get("/posts/:topic", function(req, res){
    const reqTitle = _.lowerCase(req.params.topic)
    posts.forEach(function(post){
        const storedTitle = post.title;
        if(storedTitle == reqTitle){
            res.render("viewPost", {title:storedTitle, body:post.content})
        }
    });
    res.render("viewPost");
});


app.listen("3000", function(req, res){
    console.log("Running on 3000");
});