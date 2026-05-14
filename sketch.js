//parker
let dragHandle = 15
let divX, divY
let dragging = false

let revealBox2 = false
let revealBox3 = false

//handle to drag box
var handle = 20

let collageImg
let paperImg
let stoneImg
function preload(){
  collageImg = loadImage('collage.png')
  paperImg = loadImage('papertexture.png')
  stoneImg = loadImage('stone.png')
}
function setup() {
  createCanvas(400, 400);
  //divides canvas into 4ths for box "default" shapes
  divX = width/2
  divY = height/2
}

function draw() {
  background(0);
  noStroke()
  
  //when divX, divY, that are tracking mouseX and mouseY IF DRAGGING, meets edge of canvas, reveal box
  if (divX >= width - handle)
    revealBox2 = true
  if (divY >= height - handle)
    revealBox3 = true
  

  //box 1
  fill(200, 0, 0)
  image(collageImg, 0, 0, divX, divY)
  
  //box 1 handle
  fill(200, 100, 0)
  rect(divX - handle, divY - handle, handle, handle)
    fill('black')
    textSize((divX)/12)
    text("I don't know if he loves me", 0, divY)
  
  //draw boxes when reveal box is true
  if (revealBox2 === true){
    fill(0, 200, 0)
    image(paperImg, divX, 0, width - divX, divY)
    fill('white')
    textSize((400-divX)/7)
    text("but he loves me", divX, divY)
  }
  if (revealBox3 === true){
    fill(0, 0, 200)
    image(stoneImg, 0, divY, width, height - divY)
    fill('black')
    textSize((400-divY)/2)
    text("RIGHT\nNOW", 0, ((divY)+(425-divY)/3))

  }
  

 //when dragging is true, its setting updating the division variables, divx/y to be mouseX/mouseY in certain range
  if(dragging === true){
    divX = constrain(mouseX, 10, width)
    divY = constrain(mouseY, 10, height)
  }
}

//this enables dragging ONLY IF the mouse is pressed within the bounds of the handle... it checks to see if mouseX/Y is inside this range
function mousePressed() {
  if (mouseX > divX - dragHandle && mouseX < divX && mouseY > divY - dragHandle && mouseY < divY){
    dragging = true
  }
}

function mouseReleased() {
  dragging = false;
}