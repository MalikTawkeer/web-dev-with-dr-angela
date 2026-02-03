const express = require("express");
const body_parser = require("body-parser");
const ejs = require("ejs");
const mongoose = require("mongoose");
const _ = require("lodash");

const app = express();
app.set("view engine", "ejs");
app.use(body_parser.urlencoded({ extended: true }));
app.use(express.static("public"));

//database connectivity
mongoose.connect("mongodb://127.0.0.1:27017/wikiDB", (err) => {
  if (err) {
    console.log("error while connecting to DB");
  } else {
    console.log("Connected");
  }
});

// schema
const articleSchema = new mongoose.Schema({
  title: String,
  content: String,
});

// model
const Article = mongoose.model("Article", articleSchema);

//app.route
app
  .route("/articles")
  //fetch article
  .get((req, res) => {
    Article.find((err, foundArticles) => {
      if (err) {
        console.log("Error in fetching articles");
      } else {
        console.log(foundArticles);
        res.send(foundArticles);
      }
    });
  })
  // inserting articles
  .post((req, res) => {
    const title = req.body.title;
    const content = req.body.content;
    console.log(title);
    console.log(content);
    const article = new Article({
      title: title,
      content: content,
    });
    article.save((err) => {
      if (!err) {
        console.log("Article inserted successfully");
        res.send("Article inserted successfully");
      }
    });
  })
  // deleting articles
  .delete((req, res) => {
    Article.deleteMany((err) => {
      if (!err) {
        res.send("all articles deleted");
      } else {
        console.log(err);
      }
    });
  });

//operations on a specific article by article title
app
  .route("/articles/:artcleTitle")
  .get((req, res) => {
    const a_t = req.params.artcleTitle;
    console.log(a_t);
    Article.findOne({ title: a_t }, (err, foundArticle) => {
      if (err) {
        console.log(err);
      } else {
        if (!foundArticle) {
          res.send("No article found!!");
        } else {
          res.send(foundArticle);
        }
      }
    });
  })

  .put((req, res) => {
    Article.updateOne(
      { title: req.params.artcleTitle },
      {$set:{ title: req.body.title}},
      (err)=>{
        if(!err){
          res.send("Article updated successfullly")
        }else{
          res.send("an error occured" +err)
        }
      }
    );
  });
app.listen(3000, () => {
  console.log("app is running on port 3000");
});
