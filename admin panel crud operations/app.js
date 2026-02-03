const express = require("express");
const bodyparser = require("body-parser");
const mongoose = require("mongoose");
const ejs = require("ejs");
const _ = require("lodash");

const app = express();
app.use(bodyparser.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.use(express.static("public")); //used when css is sent to browser to style it

//establishing connection with DB
mongoose.connect("mongodb://127.0.0.1:27017/AdminPanel", (err) => {
  if (err) {
    console.log("ERROR while connecting to DB");
  } else {
    console.log("CONNECTED TO DB");
  }
});

const UserSchema = new mongoose.Schema({
  name: String,
  age: Number,
  email: String,
  phone_no: Number,
});
const User = mongoose.model("User", UserSchema);

const user = new User();

//home route
app.get("/", (req, res) => {
  user.name = "moheen";
  user.age = 23;
  user.email = "malik12@gmail.com";
  user.phone_no = 121;
  user.save((err) => {
    if (err) {
      console.log(err);
    } else {
      console.log("INSERTED");
    }
  });
  User.find((err, listFound) => {
    if (err) {
      console.log(err);
    } else {
      res.render("home", { userList: listFound });
    }
  });
});

//delte user route
//delete items from database- route
app.post("/delete", (req, res) => {
    
    let delUserId = req.body.delBtn;
    console.log(delUserId)
    if (!mongoose.Types.ObjectId.isValid(delUserId)) {
      delUserId = delUserId.replace(/\s/g, "");
    }
    //console.log(typeof(delUserId));
    User.findByIdAndRemove({ _id: delUserId }, (err) => {
      if (err) {
        console.log(err);
      } else {
        console.log("item deleted");
        res.redirect("/");
      }
    });
  });

  //update route
  app.post("/update", (req, res)=>{
    const updateId = req.body.updateBtn;
    const newName = req.body.updateNameTxt;
    console.log(updateId);
    User.updateOne({_id: updateId},{name: newName}, (err)=>{

      if(err){
        console.log(err);
      }else{
        console.log("item with id < "+updateId+" >updated Successfully...");
        res.redirect("/");
      }
    });
  });


app.listen(3000, (req, res) => {
  console.log("server is running on port 3000...");
});
