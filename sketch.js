//global variables
let PosX,PosY,d;
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  background('pink');



 posX = width/2;
 posY = height/2;
  d = 100;
 

} 

function draw() {
 background('black');
 rectMode(CENTER);
 strokeweight(3);
 fill('yellow');
stroke('red');
circle(posX,posY,d);
stroke('green');
fill('purple');
circle(posX,posY,d/2);
nofill();
rect(posX,posY,d/4);
posX += 0.2;
//posY+=1;
}
