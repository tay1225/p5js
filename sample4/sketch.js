function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(240);
  
  let r = (sin(frameCount * 0.05) + 1) / 2; 
  let c1 = color(128, 0, 0);
  let c2 = color(230, 90, 40);
  let bgCol = lerpColor(c1, c2, r);
  
  fill(bgCol);
  noStroke();
  triangle(0, 0, 0, 400, 300, 200);
  
  let triX = 300 + cos(frameCount * 0.05) * 50;
  fill(0, 128, 0);
  triangle(0, 0, 600, 0, triX, 200);
  
  fill(0, 0, 128);
  triangle(600, 0, 600, 400, 300, 200);

  stroke(0);
  strokeWeight(2);
  line(0, 0, 600, 400);
  line(600, 0, 0, 400);
  noStroke(); 

  fill(255, 0, 0);
  rectMode(CENTER);
  rect(200, 300, 50, 200);
  
  fill(0, 255, 0);
  rectMode(CENTER);
  rect(500, 400, 50, 150);

  let r1 = 200 + sin(frameCount * 0.06) * 40;
  fill(255, 255, 0);
  ellipse(200, 200, r1);
  
  let r2 = 100 + cos(frameCount * 0.08) * 20;
  fill(255, 0, 255);
  ellipse(500, 300, r2);
  
  let offsetY = sin(frameCount * 0.05) * 15;
  
  fill(255, 0, 0);
  circle(400, 60 + offsetY, 100);
  
  fill(0, 255, 255);
  ellipse(450, 100 + offsetY, 200, 50);
  ellipse(350, 80 + offsetY, 200, 50);
}

function keyPressed() {
  if (key === 's') {
    saveGif('mySketch', 5);
  }
}