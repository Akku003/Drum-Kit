//adding event listeners by looping from i=0 until all the buttons get it
//Detecting button press
for(var i=0;i<document.querySelectorAll(".drum").length;i++)
{
document.querySelectorAll(".drum")[i].addEventListener("click",function (){
makeSound(this.innerHTML);
buttonAnimation(this.innerHTML);
});
}
//Detecting keyboard press
document.addEventListener("keydown",function (event){
makeSound(event.key);
buttonAnimation(event.key);
});

function makeSound(key){
switch(key){
case "w":
var audio=new Audio("./sounds/crash.mp3");
audio.play();
break;
case "w":
var audio=new Audio("./sounds/.mp3");
audio.play();
break;
case "a":
var audio=new Audio("./sounds/kick-bass.mp3");
audio.play();
break;
case "s":
var audio=new Audio("./sounds/snare.mp3");
audio.play();
break;
case "d":
var audio=new Audio("./sounds/tom-1.mp3");
audio.play();
break;
case "j":
var audio=new Audio("./sounds/tom-2.mp3");
audio.play();
break;
case "k":
var audio=new Audio("./sounds/tom-3.mp3");
audio.play();
break;
case "l":
var audio=new Audio("./sounds/tom-4.mp3");
audio.play();
break;
default:
alert("Hey! Please click a button!");
}
}
//Adding button animation
function buttonAnimation(currentKey){
document.querySelector("."+currentKey).classList.add("pressed");
setTimeout(function (){
document.querySelector("."+currentKey).classList.remove("pressed");
},100);
}