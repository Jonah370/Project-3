
let currentNum = 1;
let canvas;
let backgroundPop;
let boot; 
let chest; 
let diamond; 
let doubloon; 
let eyepatch;
let seaweed; 
let ship; 
let firstClick = false;
let clickCounter =0;
let clickText;

async function setup() {
  canvas = createCanvas(1000, 500);
  background(7,50,222);
  backgroundPop = await loadImage("./assets/BackgroundPop.png");
  boot = await loadImage("./assets/Boot.png");
  chest = await loadImage("./assets/Chest.png");
  diamond = await loadImage("./assets/Diamond.png");
  doubloon = await loadImage("./assets/Doubloon.png");
  eyepatch = await loadImage("./assets/Eyepatch.png");
  seaweed = await loadImage("./assets/Seaweed.png");
  ship = await loadImage("./assets/Ship.png");
  textSize(50);

  textMode(CENTER);
  imageMode(CENTER);
  textAlign(CENTER);
}

function draw() {
 background(7,50,222);
 if (firstClick == false) {
  image(chest,480,250);
 } else {
  image(backgroundPop,500,250)
 
  if (currentNum<1) {
    text("One in a million!",500,100);
    image(ship,500,250);
  } else if (currentNum<10) {
    text("One in 100,000",500,100);
    image(diamond,500,250);
  } else if (currentNum<100) {
    text("One in 10,000",500,100);
    image(doubloon,500,250);
  } else if (currentNum<1000) {
    text("One in 1,000",500,100);
    image(eyepatch,500,250);
  } else if (currentNum<10000) {
    text("One in 100",500,100);
    image(seaweed,500,250);
  } else {
    text("One in 10",500,100);
    image(boot,500,250);
  }
}
clickText = "Click Counter:  " + clickCounter;
text(clickText,75,50)
}

function mousePressed() {
  currentNum = int(random(1000000));
  if (firstClick == false) {
    firstClick = true
  }
  clickCounter++;
}
