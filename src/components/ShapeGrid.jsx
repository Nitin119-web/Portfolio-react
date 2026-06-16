import { useRef, useEffect } from 'react';

const ShapeGrid = ({
  direction = 'diagonal',
  speed = 0.2,
  borderColor = '#2F293A',
  squareSize = 40,
  hoverFillColor = '#0d2b25',
  shape = 'square',
  hoverTrailAmount = 0
}) => {
  const canvasRef = useRef(null);
  const requestRef = useRef(null);
  const numSquaresX = useRef(0);
  const numSquaresY = useRef(0);
  const gridOffset = useRef({ x: 0, y: 0 });
  const hoveredSquareRef = useRef(null);
  const trailCells = useRef([]);
  const cellOpacities = useRef(new Map());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const triggerElement = canvas.closest('section') || canvas.parentElement || canvas;

    const resizeObserver = new ResizeObserver(() => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      numSquaresX.current = Math.ceil(canvas.width / squareSize) + 1;
      numSquaresY.current = Math.ceil(canvas.height / squareSize) + 1;
    });
    resizeObserver.observe(canvas.parentElement || canvas);

    const drawShape = (x, y, size, fillColor, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha ?? 1;
      if (fillColor) {
        ctx.fillStyle = fillColor;
      }
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 0.5;

      ctx.beginPath();
      if (shape === 'circle') {
        ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
      } else if (shape === 'hexagon') {
        const cx = x + size / 2;
        const cy = y + size / 2;
        const r = size / 2;
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i - Math.PI / 6;
          const px = cx + r * Math.cos(angle);
          const py = cy + r * Math.sin(angle);
          i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        }
        ctx.closePath();
      } else if (shape === 'triangle') {
        ctx.moveTo(x + size / 2, y);
        ctx.lineTo(x + size, y + size);
        ctx.lineTo(x, y + size);
        ctx.closePath();
      } else {
        // square
        ctx.rect(x, y, size, size);
      }

      if (fillColor) ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    const drawGrid = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const startX = Math.floor(gridOffset.current.x / squareSize) * squareSize - gridOffset.current.x % squareSize;
      const startY = Math.floor(gridOffset.current.y / squareSize) * squareSize - gridOffset.current.y % squareSize;

      for (let x = startX; x < canvas.width + squareSize; x += squareSize) {
        for (let y = startY; y < canvas.height + squareSize; y += squareSize) {
          const cellX = Math.floor((x + gridOffset.current.x) / squareSize);
          const cellY = Math.floor((y + gridOffset.current.y) / squareSize);
          const key = `${cellX},${cellY}`;

          const hovered = hoveredSquareRef.current;
          const isHovered = hovered && hovered.x === cellX && hovered.y === cellY;

          if (isHovered) {
            // Bright filled hover cell
            drawShape(x, y, squareSize, hoverFillColor, 1);
          } else if (cellOpacities.current.has(key)) {
            const opacity = cellOpacities.current.get(key);
            if (opacity > 0.01) {
              drawShape(x, y, squareSize, hoverFillColor, opacity);
            } else {
              cellOpacities.current.delete(key);
              drawShape(x, y, squareSize, null, 1);
            }
          } else {
            drawShape(x, y, squareSize, null, 1);
          }
        }
      }
    };

    const updateOffset = () => {
      const s = speed;
      if (direction === 'right') {
        gridOffset.current.x = (gridOffset.current.x - s + squareSize) % squareSize;
      } else if (direction === 'left') {
        gridOffset.current.x = (gridOffset.current.x + s + squareSize) % squareSize;
      } else if (direction === 'up') {
        gridOffset.current.y = (gridOffset.current.y + s + squareSize) % squareSize;
      } else if (direction === 'down') {
        gridOffset.current.y = (gridOffset.current.y - s + squareSize) % squareSize;
      } else if (direction === 'diagonal') {
        gridOffset.current.x = (gridOffset.current.x - s + squareSize) % squareSize;
        gridOffset.current.y = (gridOffset.current.y - s + squareSize) % squareSize;
      }
    };

    // Fade out trail cells each frame
    const fadeTrails = () => {
      cellOpacities.current.forEach((opacity, key) => {
        cellOpacities.current.set(key, opacity * 0.9);
      });
    };

    const animate = () => {
      updateOffset();
      fadeTrails();
      drawGrid();
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const cellX = Math.floor((mouseX + gridOffset.current.x) / squareSize);
      const cellY = Math.floor((mouseY + gridOffset.current.y) / squareSize);

      const prev = hoveredSquareRef.current;
      if (!prev || prev.x !== cellX || prev.y !== cellY) {
        if (prev) {
          // Leave trail for previous cell
          const key = `${prev.x},${prev.y}`;
          cellOpacities.current.set(key, 0.6);

          if (hoverTrailAmount > 0) {
            trailCells.current.unshift({ ...prev });
            if (trailCells.current.length > hoverTrailAmount) {
              trailCells.current.pop();
            }
            trailCells.current.forEach((tc, i) => {
              const trailKey = `${tc.x},${tc.y}`;
              const trailOpacity = 0.6 * (1 - (i + 1) / (hoverTrailAmount + 1));
              cellOpacities.current.set(trailKey, trailOpacity);
            });
          }
        }
        hoveredSquareRef.current = { x: cellX, y: cellY };
      }
    };

    const handleMouseLeave = () => {
      hoveredSquareRef.current = null;
      trailCells.current = [];
    };

    triggerElement.addEventListener('mousemove', handleMouseMove);
    triggerElement.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(requestRef.current);
      resizeObserver.disconnect();
      triggerElement.removeEventListener('mousemove', handleMouseMove);
      triggerElement.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [direction, speed, borderColor, squareSize, hoverFillColor, shape, hoverTrailAmount]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ display: 'block' }}
    />
  );
};

export default ShapeGrid;
