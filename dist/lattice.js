(() => {
  const graphic = document.querySelector('.signal-lattice');
  const edges = [...graphic.querySelectorAll('.lattice-edges line')];
  const signals = [...graphic.querySelectorAll('.lattice-signals > g')];
  const nodes = [...graphic.querySelectorAll('.lattice-nodes circle')];
  const vertices = [];
  for (const x of [-1, 1]) {
    for (const y of [-1, 1]) {
      for (const z of [-1, 1]) vertices.push([x, y, z]);
    }
  }
  const connections = [];
  vertices.forEach((vertex, i) => vertices.forEach((other, j) => {
    if (j > i && vertex.filter((value, axis) => value !== other[axis]).length === 1) {
      connections.push([i, j]);
    }
  }));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true;
  let frame = null;
  let previousTime = null;
  let elapsed = 0;

  function render() {
    const yaw = Math.PI / 4 + elapsed * Math.PI * 2 / 180000;
    const pitch = Math.atan(1 / Math.sqrt(2));
    // Rigid rotation followed by orthographic projection preserves the cube.
    const points = vertices.map(([x, y, z]) => {
      const horizontal = x * Math.cos(yaw) - z * Math.sin(yaw);
      const depth = x * Math.sin(yaw) + z * Math.cos(yaw);
      return [
        200 + horizontal * 90,
        172 + (depth * Math.sin(pitch) - y * Math.cos(pitch)) * 90,
        depth * Math.cos(pitch) + y * Math.sin(pitch)
      ];
    });
    edges.forEach((edge, index) => {
      const [start, end] = connections[index].map(vertex => points[vertex]);
      edge.setAttribute('x1', start[0]);
      edge.setAttribute('y1', start[1]);
      edge.setAttribute('x2', end[0]);
      edge.setAttribute('y2', end[1]);
      edge.setAttribute('opacity', .34 + (start[2] + end[2]) * .075);
    });
    nodes.forEach((node, index) => {
      node.setAttribute('cx', points[index][0]);
      node.setAttribute('cy', points[index][1]);
    });
    signals.forEach((signal, index) => {
      // Signals interpolate along the same projected edges as the wireframe.
      const progress = (elapsed / 16000 + index / 3) % 1;
      const edge = edges[index * 4];
      const x = edge.x1.baseVal.value + (edge.x2.baseVal.value - edge.x1.baseVal.value) * progress;
      const y = edge.y1.baseVal.value + (edge.y2.baseVal.value - edge.y1.baseVal.value) * progress;
      for (const circle of signal.children) {
        circle.setAttribute('cx', x);
        circle.setAttribute('cy', y);
      }
    });
  }

  function draw(timestamp) {
    if (previousTime !== null) elapsed += Math.min(timestamp - previousTime, 100);
    previousTime = timestamp;
    render();
    frame = requestAnimationFrame(draw);
  }

  function updateAnimation() {
    cancelAnimationFrame(frame);
    previousTime = null;
    if (visible && !document.hidden && !reducedMotion.matches) {
      frame = requestAnimationFrame(draw);
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      updateAnimation();
    });
    observer.observe(graphic);
  }
  reducedMotion.addEventListener('change', updateAnimation);
  document.addEventListener('visibilitychange', updateAnimation);
  render();
  updateAnimation();
})();
