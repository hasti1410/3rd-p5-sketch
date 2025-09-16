function setup() {
  createCanvas(600, 400);
  background(255);
  noStroke();
  for (let i = 0; i < 50; i++) {
    fill(random(255), random(255), random(255), 200);
    ellipse(random(width), random(height), random(5,15));
  }
}
