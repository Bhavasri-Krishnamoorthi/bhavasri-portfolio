import { useEffect, useRef } from 'react';

const codeSymbols = ['{}', '</>', '()', '=>', '01', '1010', '#', ';'];

function AnimatedTechBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');

    if (!canvas || !context) return undefined;

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    let reducedMotion = motionPreference.matches;
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let frameId = 0;
    let lastTime = 0;
    let nodes = [];
    let symbols = [];
    let offsetX = 0;
    let offsetY = 0;
    let targetOffsetX = 0;
    let targetOffsetY = 0;
    let pointerTracking = false;

    const randomBetween = (min, max) => min + Math.random() * (max - min);

    const createScene = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width || window.innerWidth;
      height = bounds.height || window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const isMobile = width <= 760;
      const nodeCount = isMobile ? 14 : 28;

      nodes = Array.from({ length: nodeCount }, () => ({
        x: randomBetween(12, width - 12),
        y: randomBetween(12, height - 12),
        vx: randomBetween(-3.2, 3.2),
        vy: randomBetween(-2.8, 2.8),
        radius: randomBetween(1.2, 2.1)
      }));

      symbols = Array.from({ length: codeSymbols.length }, (_, index) => {
        const x = randomBetween(18, width - 30);
        return {
          value: codeSymbols[index],
          x,
          y: randomBetween(24, height - 20),
          originX: x,
          speed: randomBetween(0.7, 1.5),
          phase: randomBetween(0, Math.PI * 2)
        };
      });
    };

    const drawGrid = (time) => {
      const spacing = width <= 760 ? 48 : 56;
      context.lineWidth = 1;
      context.strokeStyle = 'rgba(116, 105, 127, 0.075)';
      context.beginPath();

      for (let x = 0; x <= width; x += spacing) {
        context.moveTo(x, 0);
        context.lineTo(x, height);
      }

      for (let y = 0; y <= height; y += spacing) {
        context.moveTo(0, y);
        context.lineTo(width, y);
      }

      context.stroke();

      for (let x = spacing; x < width; x += spacing * 3) {
        for (let y = spacing; y < height; y += spacing * 3) {
          const shimmer = (Math.sin(time * 0.00045 + x * 0.018 + y * 0.012) + 1) / 2;
          context.beginPath();
          context.fillStyle = `rgba(150, 128, 174, ${0.08 + shimmer * 0.13})`;
          context.arc(x, y, 1.15, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const drawCircuit = (points, time, index) => {
      const vertices = points.map(([x, y]) => ({ x: x * width, y: y * height }));
      const lengths = [];
      let totalLength = 0;

      for (let pointIndex = 1; pointIndex < vertices.length; pointIndex += 1) {
        const previous = vertices[pointIndex - 1];
        const current = vertices[pointIndex];
        const length = Math.hypot(current.x - previous.x, current.y - previous.y);
        lengths.push(length);
        totalLength += length;
      }

      context.beginPath();
      context.moveTo(vertices[0].x, vertices[0].y);
      vertices.slice(1).forEach(({ x, y }) => context.lineTo(x, y));
      context.strokeStyle = 'rgba(119, 108, 132, 0.11)';
      context.lineWidth = 1;
      context.stroke();

      let distance = ((time / 9200 + index * 0.23) % 1) * totalLength;
      let pulseX = vertices[0].x;
      let pulseY = vertices[0].y;

      for (let segment = 0; segment < lengths.length; segment += 1) {
        const start = vertices[segment];
        const end = vertices[segment + 1];
        const segmentLength = lengths[segment];

        if (distance <= segmentLength) {
          const progress = segmentLength === 0 ? 0 : distance / segmentLength;
          pulseX = start.x + (end.x - start.x) * progress;
          pulseY = start.y + (end.y - start.y) * progress;
          break;
        }

        distance -= segmentLength;
      }

      context.beginPath();
      context.fillStyle = 'rgba(145, 122, 172, 0.62)';
      context.shadowColor = 'rgba(145, 122, 172, 0.52)';
      context.shadowBlur = 7;
      context.arc(pulseX, pulseY, 1.8, 0, Math.PI * 2);
      context.fill();
      context.shadowBlur = 0;
    };

    const drawNetwork = (delta, time, advance) => {
      if (advance) {
        nodes.forEach((node) => {
          node.x += node.vx * delta;
          node.y += node.vy * delta;

          if (node.x < 8 || node.x > width - 8) node.vx *= -1;
          if (node.y < 8 || node.y > height - 8) node.vy *= -1;
        });
      }

      const connectionDistance = width <= 760 ? 145 : 195;
      context.lineWidth = 0.8;

      for (let first = 0; first < nodes.length; first += 1) {
        for (let second = first + 1; second < nodes.length; second += 1) {
          const start = nodes[first];
          const end = nodes[second];
          const distance = Math.hypot(end.x - start.x, end.y - start.y);
          if (distance > connectionDistance) continue;

          const visibility = 1 - distance / connectionDistance;
          context.beginPath();
          context.moveTo(start.x, start.y);
          context.lineTo(end.x, end.y);
          context.strokeStyle = `rgba(125, 112, 142, ${0.035 + visibility * 0.105})`;
          context.stroke();

          if ((first * 11 + second * 7) % 13 === 0) {
            const progress = (time / 7600 + first * 0.17 + second * 0.11) % 1;
            const pulseX = start.x + (end.x - start.x) * progress;
            const pulseY = start.y + (end.y - start.y) * progress;
            context.beginPath();
            context.fillStyle = `rgba(145, 122, 172, ${0.23 + visibility * 0.28})`;
            context.shadowColor = 'rgba(145, 122, 172, 0.48)';
            context.shadowBlur = 6;
            context.arc(pulseX, pulseY, 1.65, 0, Math.PI * 2);
            context.fill();
            context.shadowBlur = 0;
          }
        }
      }

      nodes.forEach(({ x, y, radius }) => {
        context.beginPath();
        context.fillStyle = 'rgba(123, 108, 143, 0.34)';
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      });
    };

    const drawSymbols = (delta, time, advance) => {
      context.font = `${width <= 760 ? 11 : 13}px ui-monospace, SFMono-Regular, Consolas, monospace`;
      context.textBaseline = 'middle';

      symbols.forEach((symbol) => {
        if (advance) {
          symbol.y -= symbol.speed * delta;
          symbol.x = symbol.originX + Math.sin(time * 0.00024 + symbol.phase) * 5;

          if (symbol.y < -20) {
            symbol.y = height + 18;
            symbol.originX = randomBetween(18, width - 30);
          }
        }

        context.fillStyle = 'rgba(91, 83, 101, 0.14)';
        context.fillText(symbol.value, symbol.x, symbol.y);
      });
    };

    const drawScene = (time, delta, advance) => {
      context.clearRect(0, 0, width, height);

      if (advance) {
        const easing = 1 - Math.exp(-delta * 2.5);
        offsetX += (targetOffsetX - offsetX) * easing;
        offsetY += (targetOffsetY - offsetY) * easing;
      }

      context.save();
      context.translate(offsetX, offsetY);
      drawGrid(time);
      drawCircuit([[0, 0.22], [0.075, 0.22], [0.075, 0.3], [0.16, 0.3]], time, 0);
      drawCircuit([[1, 0.2], [0.91, 0.2], [0.91, 0.28], [0.82, 0.28]], time, 1);
      drawCircuit([[0, 0.73], [0.11, 0.73], [0.11, 0.66], [0.2, 0.66]], time, 2);
      drawCircuit([[1, 0.76], [0.9, 0.76], [0.9, 0.83], [0.78, 0.83]], time, 3);
      drawNetwork(delta, time, advance);
      drawSymbols(delta, time, advance);
      context.restore();
    };

    const stop = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      lastTime = 0;
    };

    const renderFrame = (time) => {
      const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.05) : 0;
      lastTime = time;
      drawScene(time, delta, true);
      frameId = window.requestAnimationFrame(renderFrame);
    };

    const start = () => {
      if (!reducedMotion && !document.hidden && !frameId) {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    };

    const updatePointer = (event) => {
      if (event.pointerType !== 'mouse') return;
      const bounds = canvas.getBoundingClientRect();
      targetOffsetX = (((event.clientX - bounds.left) / width) - 0.5) * 7;
      targetOffsetY = (((event.clientY - bounds.top) / height) - 0.5) * 7;
    };

    const syncPointerTracking = () => {
      const shouldTrack = !reducedMotion && !coarsePointer.matches;
      if (shouldTrack === pointerTracking) return;
      pointerTracking = shouldTrack;

      if (pointerTracking) {
        window.addEventListener('pointermove', updatePointer, { passive: true });
      } else {
        window.removeEventListener('pointermove', updatePointer);
        targetOffsetX = 0;
        targetOffsetY = 0;
      }
    };

    const handleMotionChange = (event) => {
      reducedMotion = event.matches;
      syncPointerTracking();

      if (reducedMotion) {
        stop();
        offsetX = 0;
        offsetY = 0;
        drawScene(0, 0, false);
      } else {
        start();
      }
    };

    const handleResize = () => {
      createScene();
      if (reducedMotion) drawScene(0, 0, false);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    createScene();
    syncPointerTracking();
    if (reducedMotion) drawScene(0, 0, false);
    else start();

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionPreference.addEventListener('change', handleMotionChange);
    coarsePointer.addEventListener('change', syncPointerTracking);

    return () => {
      stop();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', updatePointer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionPreference.removeEventListener('change', handleMotionChange);
      coarsePointer.removeEventListener('change', syncPointerTracking);
    };
  }, []);

  return <canvas className="animated-tech-background" aria-hidden="true" ref={canvasRef} />;
}

export default AnimatedTechBackground;
