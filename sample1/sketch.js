function setup() {
  createCanvas(600, 400);
  background(240);

  fill(128,0,0)
  triangle(0, 0, 0, 400, 300, 200);
  fill(0,128,0)
  triangle(0, 0, 600, 0, 300, 200);
  fill(0,0,128)
  triangle(600, 0, 600, 400, 300, 200);

  strokeWeight(2);
  line(0, 0, 600, 400);
  line(600, 0, 0, 400);

  fill(255,0,0);
  rectMode(CENTER);
  rect(200, 300, 50,200);
  fill(0,255,0);
  rectMode(CENTER);
  rect(500, 400,50,150);

  fill(255,255,0);
  ellipse(200,200,200)
  fill(255,0,255);
  ellipse(500,300,100)
  
  fill(255,0,0);
  circle(400,60,100);
  fill(0,255,255);
  ellipse(450,100,200,50)
  ellipse(350,80,200,50)
}