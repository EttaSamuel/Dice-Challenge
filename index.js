//Generating Random dice 1
var randomNumber1= Math.floor(Math.random()*6)+1;

var diceImage1 = "dice"+randomNumber1+".png";

var sourceImage1 = "./images/"+diceImage1;

document.querySelector(".img1").setAttribute("src", sourceImage1 );

//Generating Random dice 2
var randomNumber2= Math.floor(Math.random()*6)+1;

var diceImage2 = "dice"+randomNumber2+".png";

var sourceImage2 = "./images/"+diceImage2;

document.querySelector(".img2").setAttribute("src", sourceImage2);

//changing H1 to let know who wins!
if (randomNumber1 > randomNumber2) {
    document.querySelector("h1").innerHTML = "<h3>🚩Player 1 wins!</h3>";
} else if (randomNumber1 < randomNumber2){
    document.querySelector("h1").innerHTML = "<h3>Player 2 wins🚩!</h3";
}else{
    document.querySelector("h1").innerHTML = "It's a Draw!";
}