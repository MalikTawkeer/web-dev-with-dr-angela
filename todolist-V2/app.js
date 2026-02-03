//jshint exversion:6

const express = require("express");
const bodyParser = require("body-parser");
const date = require(__dirname + "/date.js");
const mongoose = require("mongoose");
const _ = require("lodash");

const app = express();

let item = "";

//item schema
const ItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
});
//item model
const Item = mongoose.model("Item", ItemSchema);

//connectiong to DB
mongoose.connect("mongodb://127.0.0.1:27017/TodoListDB", (err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("successfully connected to DB.");
  }
});


const burger = new Item({
  name: "Burger",
});
const pizza = new Item({
  name: "Pizza",
});
const sandwitch = new Item({
  name: "Sandwitch",
});

const defaultItems = [burger, pizza, sandwitch];
//custom list schema
const listSchema = new mongoose.Schema({
  name: String,
  items: [ItemSchema],
});
//custom list model
const CustomList = mongoose.model("CustomList", listSchema);

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// home route
app.get("/", function (req, res) {
  Item.find((err, items) => {
    if (items.length === 0) {
      insertData();
      res.redirect("/");
    }
    if (err) {
      console.log(err);
    } else {
      res.render("list", { someDay: "today", newListItem: items });
    }
  });
});

//route two
app.get("/results", function (req, res) {
  res.send("you are on results page");
});

//route three
app.get("/work", function (req, res) {
  res.render("list", { someDay: "Work", newListItem: workList });
});

app.get("/:customListName", (req, res) => {
  const cusomListName = req.params.customListName;
  CustomList.findOne({ name: cusomListName }, (err, listFound) => {
    if (err) {
      console.log(err);
    } else {
      if (!listFound) {
        const cl = new CustomList({
          name: cusomListName,
          items: defaultItems,
        });
        cl.save((err) => {
          if (err) {
            console.log(err);
          } else {
            console.log("SAVED SUCCESSppp");
            res.redirect("/" + cusomListName);
          }
        });
      } else {
        res.render("list", {
          someDay: listFound.name,
          newListItem: listFound.items,
        });
      }
    }
  });
});

app.post("/", function (req, res) {
  const item = req.body.newItem;
  const listName = req.body.list;

  const new_item = new Item({
    name: item,
  });

  if (listName === "today") {
    new_item.save((err) => {
      if (err) {
        console.log(err);
      } else {
        console.log("SUCCCESSFULLT INSERTED NEW ITEM");
        res.redirect("/");
      }
    });
  } else {
    CustomList.findOne({ name: listName }, (err, foundList) => {
      if (err) {
        console.log(err);
      } else {
        foundList.items.push(new_item);
        foundList.save();
        res.redirect("/" + listName);
      }
    });
  }
});

function insertData() {
  Item.insertMany([burger, pizza, sandwitch], (err) => {
    if (err) {
      console.log(err);
    } else {
      console.log("Insert--SUCCESS");
    }
  });
}

//delete items from database route
app.post("/del", (req, res) => {
  let delItemId = req.body.checkbox;
  let listName2 = req.body.listname;
  console.log(delItemId);
  if (!mongoose.Types.ObjectId.isValid(delItemId)) {
    delItemId = delItemId.replace(/\s/g, "");
  }

  console.log("HERE");
  //checking to delete from which collection if today then from item collection
  if (listName2 === "today") {
    Item.findByIdAndRemove({ _id: delItemId }, (err) => {
      if (err) {
        console.log(err);
      } else {
        console.log("item deleted");
        // res.redirect("/");
      }
    });
  } 
  else {
    // CustomList.findOneAndUpdate({name: listName2}, {$pull:{items:{_id: delItemId}}}, (err, foundList)=>{
    //   if(!err){
    //     res.redirect("/" + listName2);
    //   }
    // })
  }
});


app.listen("3000", function () {
  console.log("Server is running on port 3000");
});
