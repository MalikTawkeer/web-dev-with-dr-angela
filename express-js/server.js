const express = require("express");

const app = express();
app.get("/", function(request, response){
    response.send("<h1>Hello everyone</h1>")
});

app.get("/contact", function(req, res){
    res.send("<h2>Contact me at: maliktow012@gmail.com</h2>")
});

app.get("/about", function(req, res){
    res.send("<h3>Name:</h3><em>Malik tawkeer</em> <h3>From:</h3><em>Ringath</em>")
});

app.get("/hobbies", function(req, res){
    res.send("playing cricket, hocky, vollyball etc");
});
app.listen(3000, function(){
    console.log("server started at port 3000");
});