
var string1 = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quos quis, enim deleniti odit ";
var string2 = "voluptatum similique ab? Velit ipsa asperiores cum accusamus? Qui temporibus consequatur neque earum adipisci quasi, accusamus provident?";
var string3 = "voluptatum similique ab? Velit ipsa asperiores cum accusamus? Qui temporibus consequatur neque earum adipisci quasi, accusamus provident?";

var noOfButtons = document.querySelectorAll(".btn").length; 

var btn;
for(var i = 0; i<noOfButtons; i++)
{
    document.querySelectorAll(".btn")[i].addEventListener("click", function(){

        switch(this.innerHTML){
            case "History":
                document.querySelector(".heading").innerHTML = "HISTORY";
                document.querySelector(".paragraph").innerHTML = string1;
                document.querySelector(".paragraph").style.color = "white";

                break;
            case "Vision":
                document.querySelector(".heading").innerHTML = "VISION";
                document.querySelector(".paragraph").innerHTML = string2;
                break;
            case "Goals":
                document.querySelector(".heading").innerHTML = "GOALS";
                document.querySelector(".paragraph").innerHTML = string3;
                break;
        }
    });

}