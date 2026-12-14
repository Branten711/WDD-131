

localStorage.setItem("username", "billybob")





//1. Setup game board, initialize characters
const character = {
    image: new Image(),
    x: 100,
    y: 450,
    velocityY: 0 
}
let gravity = 0.5 ;

//2. Game loop


//3. Helper Functions
    //detecting button presses

let canvas = document.querySelector("canvas");
canvas.width = 800;
canvas.height = 500;


let context = canvas.getContext("2d");
console.log("hi");

character.image.src = "character.png";
character.image.onload = function() {
    context.drawImage(character.image, character.x, character.y, 50, 50);
}

setInterval( update, 30);

function update() {

    // reset game screen
    context.clearRect(0,0, 800, 500);
    // redraw the character
    character.velocityY +=  gravity;
    character.y = Math.min(character.y + character.velocityY, 450);
    context.drawImage(character.image, character.x, character.y, 50, 50);

}

document.addEventListener("keydown", (e) =>{
    if (e.code == "Space") {
        character.velocityY = -10;
    }
})