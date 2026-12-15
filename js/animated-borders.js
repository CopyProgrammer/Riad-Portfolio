(() => {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches)
    document.body.classList.add("freeze");
  document.querySelectorAll("header, section, footer").forEach((panel, i) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("edge");
    svg.setAttribute("aria-hidden", "true");
    for (const [color, len, halo] of [
      ["#9b584135", 500, false],
      ["#be785a", 142, true],
      ["#e7c4a5", 150, false],
      ["#ce8e7e", 106, false],
      ["#84382b", 62, false],
      ["#ffebc9", 14, false],
    ]) {
      const line = document.createElementNS(svg.namespaceURI, "rect");
      line.setAttribute("width", "100%");
      line.setAttribute("height", "100%");
      line.setAttribute("pathLength", "1000");
      line.setAttribute("stroke", color);
      line.setAttribute("stroke-dasharray", len + " " + (500 - len));
      line.style.animationDelay = -0.8 - i * 0.56 + "s";
      if (halo) line.classList.add("halo");
      svg.appendChild(line);
    }
    panel.appendChild(svg);
  });
})();
