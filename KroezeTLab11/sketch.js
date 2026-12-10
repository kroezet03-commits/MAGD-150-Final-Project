let phase;    
let t;        
let sunY;
let moonX;
let moonY;
let stars = []; // array to hold star positions
let groundImg;


async function setup() 
{
  createCanvas(800, 500);
  groundImg = await loadImage("assets/horizon.png");
  startOver();stars = [];
for (let i = 0; i < 80; i++) {
  let starX = (i * 97) % width;
  let starY = (i * 53) % (height - 120);
  stars.push({ x: starX, y: starY });
}
}

function startOver()
{
  phase = 1;
  t = 0;
  sunY = height ;
  moonX = 90;
  moonY = 130;
}

function draw() 
{
 
  let topCol;
  let botCol;
  let dawnTop = color(35, 55, 130);
  let dawnBot = color(255, 145, 65);
  let duskTop = color(65, 30, 105);
  let duskBot = color(220, 75, 85);
  let nightTop = color(2, 4, 10);
  let nightBot = color(12, 16, 32);

  if (phase === 1) 
        {
    topCol = lerpColor(dawnTop, duskTop, t);
    botCol = lerpColor(dawnBot, duskBot, t);
     } 
  else if (phase === 2)
      {
    topCol = lerpColor(duskTop, nightTop, t);
    botCol = lerpColor(duskBot, nightBot, t);
  } 
  else
  {
    topCol = nightTop;
     botCol = nightBot;
  }

  drawGradient(topCol, botCol);

  if (phase === 1 &&  groundImg) {
    image(groundImg, width - 96, 16, 80, 50);
  }

  if (phase === 1) 
  {
    let moveSpeed = 4.2*(1.02 - t);sunY = sunY - moveSpeed;t = t + 0.006;

    if (t >= 1 || sunY <= 130)

 {
      t = 1;
      sunY = 130;
      phase = 2;
      t = 0; // reset t to 0 for phase 2
    }

  } 
  else if (phase === 2) {
    let targetMoonX = width / 2;
    let moveSpeed = 4.2*(1.02 - t); 
    moonX = moonX + moveSpeed;
    t = t + 0.007;

    if (t >= 1 || moonX >= targetMoonX) {
      t = 1;
      moonX = targetMoonX;
      phase = 3;
      t = 0; // reset t to 0 for phase 3
    }
  } 
  else if (phase === 3) 
  {
    if (t < 1) {  t = t + 0.01;  if (t > 1) { t = 1;}}
  }
  if (phase === 3) {
    noStroke();
    fill(255, 255, 230, t * 255);
    for (let i = 0; i < stars.length; i++) 
{
      ellipse(stars[i].x, stars[i].y, 3, 3);
    }
  }
  if (phase === 3) {
    stroke(255, 220, 120, t * 255);
    strokeWeight(4);
  } 
  else 
  {
    noStroke();
  }
  fill(255, 205, 50);
  ellipse(width / 2, sunY, 80, 80);

  if (phase === 2 || phase === 3) {
    noStroke();
    fill(30, 34, 48);
    ellipse(moonX, moonY, 80, 80);
  }

  noStroke();
  fill(255, 200);
  textSize(14);
  text("Phase " + phase, 16, 24);
}

function drawGradient(topColor, bottomColor) 
{
  let ctx = drawingContext;
  let grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, topColor.toString());
  grad.addColorStop(1, bottomColor.toString());

  ctx.save();
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  let showStars = true;
}

function mousePressed() {
  startOver();
}