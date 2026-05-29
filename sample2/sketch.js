function setup() {
  createCanvas(400, 600);
  background(240); 
  
  fill(255, 224, 189);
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
  fill(255);
  ellipse(160, 310, 50, 50);
  ellipse(240, 310, 50, 50); 
  fill(0);
  circle(160, 310, 20);
  circle(240, 310, 20);

  noFill();
  strokeWeight(3);
  arc(200, 350, 30, 20, 0, PI); 

  fill(255, 100, 100);
  strokeWeight(2);
  arc(200, 375, 80, 60, 0, PI);
  line(160, 375, 240, 375);

  stroke(10);
  fill(0, 50, 255);
  rect(80, 470, 240, 130, 50, 50, 0, 0);
}
