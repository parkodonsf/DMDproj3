let phrase = ['I', 'dont', 'know', 'if', 'he', 'loves', 'me', 'but', 'he', 'loves', 'me', 'right', 'now']
let px = []
let py = []
let vx = []
let vy = []
let DCTopt = [-1, 1]
let DCTx = []
let DCTy = []
let speed = []

let hold

let paperImg
let greenImg
function preload(){
  paperImg = loadImage('papertexture.png')

  
}

function setup() {
  createCanvas(400, 400);

    for (let i = 0; i < phrase.length; i++){
    px[i] = random(0, width)
    py[i] = random(0, height)
    vx[i] = 0
    vy[i] = 0
    DCTx[i] = random(DCTopt)
    DCTy[i] = random(DCTopt)
    speed[i] = random(0.1, 10)

    }
}


function draw() {

  textSize(20)


  for (let i = 0; i < phrase.length; i++){

  textSize(50)
  strokeWeight(1)
  stroke('red')
  textAlign(CENTER)
  if ((mouseX >= px[i] - 60 && mouseX <= px[i] + 60) && (mouseY >= py[i] - 60 && mouseY <= py[i] + 60))
  {
    fill('blue')

  }else{
    fill('yellow')
  
  }
  if (DCTx[i] === -1){
    px[i] -= 0.5 * speed[i]
  }
  if (DCTx[i] === 1){
    px[i] += 0.5 * speed[i]
  }
  if (px[i] < 10){
    DCTx[i] = 1
    DCTy[i] = random(DCTopt)
    speed[i] = random(0.1, 10)
  }
  if (px[i] > width - 10){
    DCTx[i] = -1
    DCTy[i] = random(DCTopt)
    speed[i] = random(0.1, 10)
  }
  
  if (DCTy[i] === -1){
  py[i] -= 0.5 * speed[i]
  }
  if (DCTy[i] === 1){
    py[i] += 0.5 * speed[i]
    
  }
  if (py[i] < 10){
    DCTy[i] = 1
    DCTx[i] = random(DCTopt)
    speed[i] = random(0.1, 10)
  }
  if (py[i] > height - 10){
    DCTy[i] = -1
    DCTx[i] = random(DCTopt)
    speed[i] = random(0.1, 10)
  }

    if (hold === true){
    px[i] += (mouseX - px[i]) * 0.2
    py[i] += (mouseY - py[i]) * 0.2
    background(255)
    textAlign(CENTER)
    textSize(50)
    fill('green')
    
  }
  tint(255, 10)

 text(phrase[i], px[i], py[i])




  }
  
  tint(255, 10)
  blendMode(BLEND)
  image(paperImg, 0, 0, width, height)
  blendMode(SOFT_LIGHT)
  //image(paperImg, 0, 0, width, height)
  blendMode(BLEND)
}

function mousePressed(){
  hold = !hold
  background(255)
}