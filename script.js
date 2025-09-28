let insideOfHair = document.getElementById("hair"); //access hair layer of goku's face
let button = document.getElementById("transform"); //access an item with transform
let audio = document.getElementById("saiyanSound"); //access an item with saiyanSound
let background = document.getElementById("backgroundMusic"); //access an item with backgroundMusic

const colors = ["yellow", "purple", "blue", "green", "red", "gold", "silver", "orange"]; //colors
let index = 0; //initialize index to 0

button.addEventListener("click", () => {
    index = Math.floor(Math.random() * colors.length); //randomly choose a color
    insideOfHair.querySelector("path").setAttribute("fill", colors[index]); 
    
    audio.currentTime = 0; //restart
    audio.play(); //play goku's audio
}); 
