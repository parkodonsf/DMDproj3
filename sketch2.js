//parker
//this turned out to be an interesting poem maker thing
let phrase = ['I', 'dont', 'know', 'if', 'he', 'loves', 'me', 'but', 'he', 'loves', 'me', 'right', 'now']
let x = []
let y = []

//velocity parameters
let vx = []
let vy = []

let attracting = true
let paperImg
function preload(){
  paperImg = loadImage('papertexture.png')
}
function setup() {
  createCanvas(400, 400)
  textFont('Helvetica')
  textSize(22)

//set initial positions of words
//i "visits" different points of x, y arrays and set them to random, as long as array point is under the words length, giving them all random coordinates
  for (let i = 0; i < phrase.length; i++){
    x[i] = random(40, width - 40)
    y[i] = random(40, height - 40)
    vx[i] = 0
    vy[i] = 0

          image(paperImg, 0, 0, width, height)
    blendMode(DODGE)

        tint(50, 10, 0);

  }
}

function draw(){



  //might change this later to be an image?

  
  //same idea as prior for loop, i is visiting each point in array, if attracting is true and moving them towards mouse. 
  for (let i = 0; i < phrase.length; i++){
    if (attracting == true){
      vx[i] += (mouseX - x[i]) *0.015
      vy[i] += (mouseY - y[i]) *0.015

    }
    // this "slows" movement so words don't keep traveling forever... .88 seems like the right value here but i might keep fiddling with this to get different effects

    vx[i] *= 0.88
    vy[i] *= 0.88
    //adds velocity to x and y positions respectively
    x[i] += vx[i]
    y[i] += vy[i]
    textAlign(CENTER)
    //since each time for loop runs, it adds 1 to i, this prints every word at the respective x, y coordinates

    
    noStroke()
    blendMode(SOFT_LIGHT)
    fill('orange')
 
    text(phrase[i], x[i], y[i])

     strokeWeight(1)

    stroke('orange')
    line(x[i], y[i], x[i+1], y[i+1])






  }
}
function mousePressed() {
  
  //when mouse pressed, attracting is then toggled to whatever it is not
  //i dont believe we learned not in class, I just was googling how to do toggleable variables
  attracting = !attracting

  //when attracting turns false, each velocity becomes random, exploding in different directions
  if (attracting == false) {
    for (let i = 0; i < phrase.length; i++) {
      vx[i] = random(-20, 20)
      vy[i] = random(-20, 20)
    }
  }

}