const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/fruitsDB", {useNewUrlParser: true});

//structure of every fruit documetn
const fruitSchema = new mongoose.Schema({
  name: String,
  review: String,
  rating: Number
});

//interface bw mongobd and application 
const Fruit = mongoose.model("Fruit", fruitSchema);

const fruit = new Fruit({
  name: "mango",
  review: "best in taste go for it",
  rating: "5"
});

fruit.save();
console.log(fruit);