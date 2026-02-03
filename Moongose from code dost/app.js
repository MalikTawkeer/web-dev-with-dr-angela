const express = require("express");
const mongoose = require("mongoose");

const app = express();

//making db connection....
mongoose
  .connect("mongodb://127.0.0.1:27017/NewDB")
  .then(() => console.log("CONNECTED"))
  .catch((err) => {
    console.log(err);
  });

  //creating fruits schema
const FruitSchema = new mongoose.Schema({
    name:{
      type: String,
      required: true
    },
    rating:{
      type: Number,
      min: 1,
      max: 10
    },
    review: String
  });

//creating student schema
const StudentSchema = new mongoose.Schema({
  name: String,
  roll_no: Number,
  course: String,
  favFruit:FruitSchema
});
//student model
const Student = mongoose.model("Student", StudentSchema);


//fruit model
const Fruit = mongoose.model("Fruit", FruitSchema);

//student route
app.get("/students", (req, res) => {
  const student = new Student();
  student.name = "aafnan sheeraz";
  student.roll_no = 2;
  student.course = "UKG";
  student.save();
  res.send("DONE-1");
});

//fruit route
app.get("/fruits", (req, res) => {
  const fruit = new Fruit();
  fruit.name = "GRAPES";
  fruit.rating = 8;
  fruit.review = "this one is awesome , go for it";
  fruit.save();
  res.send("done-2");
});
//inserting bulk of data items into mongo DB
const orange = new Fruit({
  name: "orange",
  rating: 8,
  review: "zbr 10",
});
const kiwi = new Fruit({
  name: "kiwi",
  rating: 6,
  review: "very sore , it is good",
});
// //insert all items statement
// Fruit.insertMany([orange, kiwi], (err) => {
//   if (err) {
//     console.log("ERROR WHILE INSERTING", err);
//   } else {-

//     console.log("SUCCESS");
//   }
// });


//READING FROM DATABASE

// read all data aviluable in DB
Fruit.find({rating:{$gt:7}},(err, fruits)=>{
    if(err){
        console.log("Error Occured!!");
    }else{
        
        fruits.forEach(function(fruit){
            console.log(fruit.name);
        })
        
    }
// mongoose.connection.close();    
})

//************************************** UPDATING**************************************
//UPDATING THE ONLY ONE DATA INSIDE THE MONGO DB
Fruit.updateOne({_id:"649173e9f5c549562a5374a8"},{name:"GAGAD DAVA?"},(err)=>{
    if(err){
        console.log(err);
    }
    else{
        console.log("UPDATED SUCCESSFLLY:");
    }
});
//UPDATING THE MULTIPLE DATA INSIDE THE MONGO DB
Fruit.updateMany({name:"orange"},{name:"ABC"}, (err)=>{
    if(err){
        console.log(err);
    }else{
        console.log("SUCCESSFULLY UPDATED MULTIPLE DATA RECORDS.")
    }
})



//************************************** DELETING**********************************************
//deleting one record
Fruit.deleteOne({name:"ABC"}, (err)=>{
    if(err){
        console.log(err)
    }else{
        console.log("Deleted successfully!!");
    }
})
//deleting multiple records
Fruit.deleteMany({name:"pine apple"}, (err)=>{
    if(err){
        console.log(err);
    }else{
        console.log("DELETED SUCCESSFULLY");
    }
})

// establishng relationships bw to collections
const pineapple = new Fruit({
    name:"PINE-APPLE",
    rating:2,
    review:"kal kharab"
});
pineapple.save();

const towkeer = new Student({
    name: "malikt tawkeer ",
    roll_no: 41,
    course:"MCA",
    favFruit: pineapple
});
towkeer.save((err)=>{
    console.log("insert new");
});

const mulberry = new Fruit({
    name:"mulberry",
    rating: 9,
    review: "juicy fruit"
});
mulberry.save();

Student.updateMany({roll_no:2},{favFruit: mulberry}, (err)=>{
    if(err){
        console.log(err);
    }else{
        console.log("UpdatedDD");
    }
})

app.listen(3000, (req, res) => {
  console.log("Server Is Running On Port Number: 3000");
});
