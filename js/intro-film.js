(() => {
  const q = (s) => document.querySelector(s),
    f = q("#film");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  f.showModal();
  let timer;
  const list = [];
  f.onclose = () => {
    clearTimeout(timer);
    list.forEach((a) => a.cancel());
  };

  const waves = q("#waves");
  waves.innerHTML = Array.from(
    { length: 32 },
    (_, i) =>
      '<path fill="none" stroke="#ffc292" stroke-opacity=".12" stroke-width=".8" d="M-10 ' +
      (52 + i * 8) +
      " C 360 " +
      (550 - i * 17) +
      " 790 " +
      (820 - i * 10) +
      " 1210 " +
      (460 + i * 8) +
      '"/>',
  ).join("");
  document.addEventListener("DOMContentLoaded", () => {
    if (!f.open) return;
    const seal = q("#seal"),
      r = q("nav .logo svg").getBoundingClientRect(),
      s = seal.getBoundingClientRect(),
      up =
        "translateY(-" +
        (q("#identity").offsetHeight / 2 + s.height / 2 - 20) +
        "px)";
    const go = (
      el,
      frames,
      delay,
      duration,
      easing = "cubic-bezier(.22,.75,.22,1)",
    ) =>
      list.push(el.animate(frames, { delay, duration, easing, fill: "both" }));
    go(
      waves,
      [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }],
      0,
      1700,
    );
    go(
      waves,
      [{ transform: "translateY(0)" }, { transform: "translateY(9%)" }],
      0,
      3500,
      "linear",
    );
    go(seal.children[0], [{ opacity: 0 }, { opacity: 1 }], 0, 400);
    go(
      seal.children[1],
      [{ clipPath: "inset(100% 0 0)" }, { clipPath: "inset(0)" }],
      180,
      440,
    );
    go(
      seal.children[2],
      [
        { strokeDasharray: "65", strokeDashoffset: 65 },
        { strokeDasharray: "65", strokeDashoffset: 0 },
      ],
      320,
      520,
    );
    const rise = [
      { opacity: 0, transform: "translateY(20px)" },
      { opacity: 1, transform: "none" },
    ];
    go(q("#identity strong"), [{ opacity: 0 }, { opacity: 1 }], 680, 580);
    f.querySelectorAll("#roles span").forEach((el, i) =>
      go(el, rise, 970 + i * 130, 450),
    );
    go(q("#identity"), [{ opacity: 1 }, { opacity: 0 }], 2510, 370);
    go(
      q("#veil"),
      [{ clipPath: "inset(0)" }, { clipPath: "inset(0 0 100% 0)" }],
      2680,
      910,
      "ease-in-out",
    );
    go(
      seal,
      [
        { transform: "none", easing: "ease-in-out" },
        { transform: up, offset: 0.2 },
        { transform: up, offset: 0.65, easing: "ease-in-out" },
        {
          transform:
            "translate(" +
            (r.left - s.left + (r.width - s.width) / 2) +
            "px," +
            (r.top - s.top + (r.height - s.height) / 2) +
            "px) scale(" +
            r.width / s.width +
            ")",
        },
      ],
      450,
      3100,
      "linear",
    );
    go(q("nav .logo"), [{ opacity: 0 }, { opacity: 1 }], 3510, 80);
    go(seal, [{ opacity: 1 }, { opacity: 0 }], 3540, 80);
    [".hero figure", ".hero h1", ".hero h3", ".hero p"].forEach((key, i) =>
      go(q(key), rise, 2950 + i * 80, 610),
    );
    list.forEach((a) => a.pause());
    let visible = false,
      last = 0,
      elapsed = 0;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
    });
    observer.observe(f);
    f.addEventListener("close", () => observer.disconnect(), { once: true });
    function tick(now) {
      if (!f.open) return;
      if (document.hidden || !visible) {
        last = 0;
        requestAnimationFrame(tick);
        return;
      }
      if (last) elapsed += Math.min(now - last, 100);
      last = now;
      const time = reduced
        ? 1900
        : elapsed < 1900
          ? elapsed
          : Math.max(1900, elapsed - 1400);
      if (time >= 2670) f.classList.add("lifting");
      list.forEach((a) => (a.currentTime = time));
      if (elapsed >= (reduced ? 2400 : 5150)) f.close();
      else requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
})();
