/**
 * LeatherTextureGen.js (Reused for Manila File Texture)
 * Procedural paper/cardboard texture generator (Color Map + Normal Map)
 * Draws realistic cardstock office file folder panels and crease lines.
 */

/**
 * Generates a procedural manila paper/cardboard texture for a panel.
 * @param {number} width - Canvas width
 * @param {number} height - Canvas height
 * @param {boolean} isFront - Whether this is the front folder cover or the back cover
 */
export function generateLeatherTextures(width, height, isFront = false) {
  // 1. Create canvases
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const colorCtx = colorCanvas.getContext('2d');

  const heightCanvas = document.createElement('canvas');
  heightCanvas.width = width;
  heightCanvas.height = height;
  const heightCtx = heightCanvas.getContext('2d');

  const colorImgData = colorCtx.getImageData(0, 0, width, height);
  const heightImgData = heightCtx.getImageData(0, 0, width, height);

  // 2. Color Gradient and Fibrous Paper Texture loops
  // Kraft paper cardboard brown color range:
  // Front: #ab7b56 (171, 123, 86) to #6a4023 (106, 64, 35)
  // Back:  #a2724c (162, 114, 76) to #5e3518 (94, 53, 24)
  const R1 = isFront ? 171 : 162;
  const G1 = isFront ? 123 : 114;
  const B1 = isFront ? 86 : 76;

  const R2 = isFront ? 106 : 94;
  const G2 = isFront ? 64 : 53;
  const B2 = isFront ? 35 : 24;

  for (let y = 0; y < height; y++) {
    const t = y / height;
    const rBase = R1 + t * (R2 - R1);
    const gBase = G1 + t * (G2 - G1);
    const bBase = B1 + t * (B2 - B1);

    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;

      // Fine high-frequency cardstock paper fiber noise
      const paperNoise = Math.random() * 10 - 5;
      
      // Horizontal and vertical paper grain waves
      const fiberH = Math.sin(x * 0.6) * Math.cos(y * 0.05) * 3;
      const fiberV = Math.sin(y * 0.6) * Math.cos(x * 0.05) * 3;
      
      // Large-scale paper thickness variations (cloudiness)
      const cloud = Math.sin(x * 0.02) * Math.cos(y * 0.02) * 6;

      const finalH = Math.max(0, Math.min(255, 128 + paperNoise + fiberH + fiberV + cloud * 0.5));
      heightImgData.data[idx] = finalH;
      heightImgData.data[idx + 1] = finalH;
      heightImgData.data[idx + 2] = finalH;
      heightImgData.data[idx + 3] = 255;

      // Cardboard Ambient Occlusion (valleys of fibers are slightly darker/shaded)
      const ao = 0.88 + 0.12 * (finalH / 255);
      
      const r = Math.max(0, Math.min(255, (rBase + cloud * 0.3) * ao));
      const g = Math.max(0, Math.min(255, (gBase + cloud * 0.3) * ao));
      const b = Math.max(0, Math.min(255, (bBase + cloud * 0.3) * ao));

      colorImgData.data[idx] = r;
      colorImgData.data[idx + 1] = g;
      colorImgData.data[idx + 2] = b;
      colorImgData.data[idx + 3] = 255;
    }
  }

  colorCtx.putImageData(colorImgData, 0, 0);
  heightCtx.putImageData(heightImgData, 0, 0);

  // 3. Draw pressed creases along the borders
  const borderMargin = 8;
  const creasePaths = [];

  // Card edge border fold line
  const borderPath = [
    { x: borderMargin, y: borderMargin },
    { x: width - borderMargin, y: borderMargin },
    { x: width - borderMargin, y: height - borderMargin },
    { x: borderMargin, y: height - borderMargin },
    { x: borderMargin, y: borderMargin }
  ];
  creasePaths.push(borderPath);

  // Index tab border line if back panel
  if (!isFront) {
    const tabPath = [
      { x: borderMargin, y: borderMargin },
      { x: borderMargin, y: 1 },
      { x: 120, y: 1 },
      { x: 120, y: borderMargin }
    ];
    creasePaths.push(tabPath);
  }

  creasePaths.forEach((path) => {
    drawCreaseLine(colorCtx, heightCtx, path);
  });

  // 4. Calculate Normal Map from the Height Canvas
  const normalCanvas = generateNormalMapFromHeight(heightCanvas);

  return {
    colorCanvas,
    normalCanvas
  };
}

/**
 * Draws a realistic pressed cardboard crease line onto color and heightmap canvases.
 */
function drawCreaseLine(colorCtx, heightCtx, points) {
  if (points.length < 2) return;

  // 1. Draw pressed groove on Height Map (valley h=80, adjacent ridge h=180)
  heightCtx.save();
  heightCtx.lineJoin = 'round';
  heightCtx.lineCap = 'round';

  heightCtx.strokeStyle = '#505050'; // Valley
  heightCtx.lineWidth = 1.5;
  heightCtx.beginPath();
  points.forEach((p, idx) => {
    if (idx === 0) heightCtx.moveTo(p.x, p.y);
    else heightCtx.lineTo(p.x, p.y);
  });
  heightCtx.stroke();

  heightCtx.strokeStyle = '#b0b0b0'; // Ridge
  heightCtx.beginPath();
  points.forEach((p, idx) => {
    if (idx === 0) heightCtx.moveTo(p.x + 1.2, p.y + 1.2);
    else heightCtx.lineTo(p.x + 1.2, p.y + 1.2);
  });
  heightCtx.stroke();
  heightCtx.restore();

  // 2. Draw subtle color crease on Color Map
  colorCtx.save();
  colorCtx.lineJoin = 'round';
  colorCtx.lineCap = 'round';

  colorCtx.strokeStyle = 'rgba(0, 0, 0, 0.12)'; // crease shadow
  colorCtx.lineWidth = 1.2;
  colorCtx.beginPath();
  points.forEach((p, idx) => {
    if (idx === 0) colorCtx.moveTo(p.x, p.y);
    else colorCtx.lineTo(p.x, p.y);
  });
  colorCtx.stroke();

  colorCtx.strokeStyle = 'rgba(255, 255, 255, 0.22)'; // crease highlight
  colorCtx.beginPath();
  points.forEach((p, idx) => {
    if (idx === 0) colorCtx.moveTo(p.x + 1.2, p.y + 1.2);
    else colorCtx.lineTo(p.x + 1.2, p.y + 1.2);
  });
  colorCtx.stroke();
  colorCtx.restore();
}

/**
 * Calculates a Normal Map from a Grayscale Height Map using a Sobel filter.
 */
function generateNormalMapFromHeight(heightCanvas) {
  const width = heightCanvas.width;
  const height = heightCanvas.height;
  const hCtx = heightCanvas.getContext('2d');
  const hImgData = hCtx.getImageData(0, 0, width, height);

  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = width;
  normalCanvas.height = height;
  const nCtx = normalCanvas.getContext('2d');
  const nImgData = nCtx.createImageData(width, height);

  const data = hImgData.data;
  const normalData = nImgData.data;

  // Strength scale of normal mapping for paper grain (softer than leather)
  const strength = 1.8;

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const idx = (y * width + x) * 4;

      const h00 = data[((y - 1) * width + (x - 1)) * 4];
      const h10 = data[((y - 1) * width + x) * 4];
      const h20 = data[((y - 1) * width + (x + 1)) * 4];
      
      const h01 = data[(y * width + (x - 1)) * 4];
      const h21 = data[(y * width + (x + 1)) * 4];

      const h02 = data[((y + 1) * width + (x - 1)) * 4];
      const h12 = data[((y + 1) * width + x) * 4];
      const h22 = data[((y + 1) * width + (x + 1)) * 4];

      const dx = (h20 + 2.0 * h21 + h22) - (h00 + 2.0 * h01 + h02);
      const dy = (h02 + 2.0 * h12 + h22) - (h00 + 2.0 * h10 + h20);

      const nx = -dx * strength / 255.0;
      const ny = -dy * strength / 255.0;
      const nz = 1.0;

      const len = Math.sqrt(nx*nx + ny*ny + nz*nz);
      const normalX = nx / len;
      const normalY = ny / len;
      const normalZ = nz / len;

      normalData[idx] = Math.max(0, Math.min(255, (normalX * 0.5 + 0.5) * 255));
      normalData[idx + 1] = Math.max(0, Math.min(255, (normalY * 0.5 + 0.5) * 255));
      normalData[idx + 2] = Math.max(0, Math.min(255, (normalZ * 0.5 + 0.5) * 255));
      normalData[idx + 3] = 255;
    }
  }

  for (let x = 0; x < width; x++) {
    copyPixel(normalData, (1 * width + x) * 4, (0 * width + x) * 4);
    copyPixel(normalData, ((height - 2) * width + x) * 4, ((height - 1) * width + x) * 4);
  }
  for (let y = 0; y < height; y++) {
    copyPixel(normalData, (y * width + 1) * 4, (y * width + 0) * 4);
    copyPixel(normalData, (y * width + (width - 2)) * 4, (y * width + (width - 1)) * 4);
  }

  nCtx.putImageData(nImgData, 0, 0);
  return normalCanvas;
}

function copyPixel(data, fromIdx, toIdx) {
  data[toIdx] = data[fromIdx];
  data[toIdx + 1] = data[fromIdx + 1];
  data[toIdx + 2] = data[fromIdx + 2];
  data[toIdx + 3] = data[fromIdx + 3];
}
