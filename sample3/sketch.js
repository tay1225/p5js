let eyeSize = 20;
let mouthOpen = 0;
let cloudX = 0; 

function setup() {
  createCanvas(400, 600);
}

function draw() {
  background(135, 206, 235); 

  if (mouseIsPressed || keyIsPressed) {
    cloudX = cloudX + 5;
  }
  
  if (cloudX > 400) {
    cloudX = -400;
  }
  fill(255, 255, 0); 
  noStroke();
  circle(350, 50, 60); 
  
  noStroke();
  fill(255);
  ellipse(80 + cloudX, 100, 70, 50);
  ellipse(110 + cloudX, 100, 90, 60);
  ellipse(140 + cloudX, 100, 60, 40);
  ellipse(300 + cloudX, 200, 60, 40);
  ellipse(330 + cloudX, 200, 80, 50);
  ellipse(50 + cloudX, 500, 80, 50);
  ellipse(90 + cloudX, 500, 100, 60);

  
  fill(255, 224, 189);
  stroke(0);
  strokeWeight(2);
  rect(170, 400, 60, 100);


  fill(50);
  noStroke();
  ellipse(200, 250, 240, 200);

  stroke(0);
  strokeWeight(2);
  fill(255, 220, 189);
  ellipse(200, 310, 200, 200);

  fill(50);
  noStroke();
  arc(200, 265, 220, 120, PI, TWO_PI);
  ellipse(120, 260, 40, 50);
  ellipse(160, 255, 45, 55);
  ellipse(200, 255, 45, 55);
  ellipse(240, 255, 45, 55);
  ellipse(280, 260, 40, 50);

  stroke(0);
  strokeWeight(2);
  
  if (mouseIsPressed) {

    noFill();
    strokeWeight(4);
    arc(160, 315, 50, 20, PI, TWO_PI); 
    arc(240, 315, 50, 20, PI, TWO_PI);
  } else {
    strokeWeight(2);
    fill(255);
    ellipse(160, 310, 50, 50); 
    ellipse(240, 310, 50, 50); 
    fill(0);
    circle(160, 310, eyeSize); 
    circle(240, 310, eyeSize); 
  }

  fill(255, 150, 150, 150); 
  noStroke();
  ellipse(140, 340, 30, 20); 
  ellipse(260, 340, 30, 20); 
  
  noFill();
  stroke(0);
  strokeWeight(3);
  arc(200, 350, 30, 20, 0, PI);

  fill(255, 100, 100);
  strokeWeight(2);
  if (keyIsPressed) {
    mouthOpen = 30;
  } else {
    mouthOpen = 0;
  }
  arc(200, 375, 80, 60 + mouthOpen, 0, PI);
  line(160, 375, 240, 375);

  stroke(10);
  fill(125, 125, 125); 
  
  rect(80, 470, 240, 130, 50, 50, 0, 0);

  fill(0); 
  noStroke(); 
  circle(200, 500, 15);
  circle(200, 535, 15); 
  circle(200, 570, 15); 
}
function keyPressed(){
  if(key==='s'){
    saveGif('20223131박효철_과제3',10)
  }
}