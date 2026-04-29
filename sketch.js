let palette;
let colorOffsets = [];

let cols, rows;

function setup() {
  createCanvas(windowWidth, windowHeight);
  rectMode(CENTER);
  colorMode(RGB, 255, 255, 255, 100);
  noStroke();

  palette = [
    color(10, 20, 60),     // dark blue
    color(30, 50, 120),    // blue
    color(255, 255, 255),  // white
    color(255, 180, 60),   // orange
    color(255, 220, 90),   // yellow
    color(140, 80, 180)    // purple
  ];

  setupGrid();
}

function setupGrid() {
  cols = floor(width / 160);
  rows = floor(height / 160);

  let total = cols * rows;

  colorOffsets = [];
  for (let i = 0; i < total; i++) {
    colorOffsets[i] = floor(random(palette.length));
  }
}

function draw() {
  background(245);

  let cellW = width / cols;
  let cellH = height / rows;

  let mx = map(mouseX, 0, width, -20, 20);
  let my = map(mouseY, 0, height, -20, 20);

  let breathe = sin(frameCount * 0.015) * 8;

  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {

      let index = i + j * cols;

      let x = i * cellW + cellW / 2;
      let y = j * cellH + cellH / 2;

      let baseIndex = colorOffsets[index];

      // BUILD COLOR RELATIONSHIP (key change)
      let outerCol = palette[baseIndex];

      // intentionally contrasting / relational layering
      let midCol   = palette[(baseIndex + 3) % palette.length]; // strong contrast
      let innerCol = palette[(baseIndex + 1) % palette.length]; // adjacent shift
      let coreCol  = palette[(baseIndex + 4) % palette.length]; // secondary contrast

      // OUTER (base identity)
      fill(outerCol);
      rect(x, y, cellW * 0.9 + breathe * 0.5, cellH * 0.9 + breathe * 0.5);

      // MIDDLE (contrasting inversion)
      fill(midCol);
      rect(
        x + mx * 0.3,
        y + my * 0.3,
        cellW * 0.6 + breathe * 0.3,
        cellH * 0.6 + breathe * 0.3
      );

      // INNER (harmonic shift)
      fill(innerCol);
      rect(
        x + mx * 0.6,
        y + my * 0.6,
        cellW * 0.35 + breathe * 0.2,
        cellH * 0.35 + breathe * 0.2
      );

      // CORE (final tension point)
      fill(coreCol);
      rect(
        x + mx,
        y + my,
        cellW * 0.15 + breathe * 0.1,
        cellH * 0.15 + breathe * 0.1
      );
    }
  }

  // subtle atmospheric overlay
  fill(255, 255, 255, 5);
  rect(width / 2, height / 2, width, height);
}

function mousePressed() {
  let cellW = width / cols;
  let cellH = height / rows;

  let i = floor(mouseX / cellW);
  let j = floor(mouseY / cellH);

  if (i >= 0 && i < cols && j >= 0 && j < rows) {
    let index = i + j * cols;
    colorOffsets[index] = floor(random(palette.length));
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  setupGrid();
}