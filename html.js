$("h1").css("color","red");


	//add one class ata time 
//$("h1").addClass("big-title");

	//add multiple classes at a time
//$("h1").addClass("big-title mar-50");


		// change element text

//$("h1").text("malik"); 
//$("button").html("<em> hey</em>");

		// manipulating attributes of elements 
$("img").attr("src","icon.png");

$("a").attr("href","https://tel.com");

		//adding event listeners
/* $("h1").click(function(){
	$("h1").css("color","purple");
	$("h1").addClass("big-title"); */
	

$("button").click(function(){
	$("h1").css("color","green");
});


	//DETECTING KEYPRESSES
	var ip ="";
$("input").keypress(function(event){
	ip = ip + event.key;
	$("h3").text(ip);
	console.log(event.key);
});


// a small task

$(document).keypress(function(event){
	console.log(event.key);
	$("h1").text(event.key);
});


// use of on("event" function(){})

$("h1").on("mouseover", function(){
	//alert("u took the mouse h1 element");
});



		//before , after , ........
$("h1").before("<button>Go</button>");
$("h1").after("<button>Go</button>");

$("h1").prepend("<button>No</button>");
$("h1").append("<button>No</button>");

//$("button").remove();


		// ANIMATION
$("button").on("click", function(){
	//$("h1").slideToggle();
	//$("h1").animate({opacity: 0.4});
	$("h1").slideUp().slideDown().animate({opacity: 0.5});
	
});


