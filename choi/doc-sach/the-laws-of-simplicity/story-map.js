import { createPlate, draw } from "./motion.js";

const width = 2200;
const height = 1060;
const frameWidth = 360;
const frameHeight = 246;
const locations = [
  [250, 230], [670, 215], [1100, 190], [1530, 220], [1950, 245],
  [1950, 535], [1530, 515], [1100, 480], [670, 510], [250, 560],
  [250, 865], [670, 820], [1100, 785], [1530, 815], [1950, 850]
];

export function createStoryMap(viewport, world, route, lessons) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const ink = route.getContext("2d");
  if (ink) {
    ink.beginPath();
    locations.forEach(([x, y], index) => index ? ink.lineTo(x, y) : ink.moveTo(x, y));
    ink.strokeStyle = "#d6b37c";
    ink.lineWidth = 4;
    ink.setLineDash([6, 13]);
    ink.stroke();
  }
  const scenes = locations.map(([x, y], index) => {
    const card = document.createElement("div");
    card.className = "map-scene";
    card.style.left = x + "px";
    card.style.top = y + "px";
    const illustration = document.createElement("canvas");
    illustration.width = 600;
    illustration.height = 410;
    const label = document.createElement("span");
    label.textContent = lessons[index][1];
    card.append(illustration, label);
    world.append(card);
    draw(illustration, index, 0);
    return { card, plate: createPlate(illustration) };
  });

  let index = -1;
  let flight;
  let viewportWidth = 0;
  let viewportHeight = 0;

  function camera(x, y, scale) {
    return `translate(${viewport.clientWidth / 2 - x * scale}px, ${viewport.clientHeight / 2 - y * scale}px) scale(${scale})`;
  }

  function focus() {
    const scale = Math.min(viewport.clientWidth / (frameWidth + 26), viewport.clientHeight / (frameHeight + 24));
    return camera(...locations[index], scale);
  }

  function overview() {
    const scale = Math.min(viewport.clientWidth / width, viewport.clientHeight / height);
    return camera(width / 2, height / 2, scale * .94);
  }

  new ResizeObserver(() => {
    if (index < 0 || !viewport.clientWidth) return;
    if (viewport.clientWidth === viewportWidth && viewport.clientHeight === viewportHeight) return;
    viewportWidth = viewport.clientWidth;
    viewportHeight = viewport.clientHeight;
    flight?.cancel();
    world.style.transform = focus();
  }).observe(viewport);

  return {
    open(next) {
      viewportWidth = viewport.clientWidth;
      viewportHeight = viewport.clientHeight;
      const first = index < 0;
      const start = first ? overview() : getComputedStyle(world).transform;
      const wide = first || Math.abs(index - next) > 1 || [0, 5, 10, 11, 14].includes(Math.max(index, next));
      scenes[index]?.card.classList.remove("map-current");
      index = next;
      const scene = scenes[index];
      scene.card.classList.add("map-current");
      scene.plate.open(index);
      flight?.cancel();
      const end = focus();
      world.style.transform = end;
      if (reduced.matches) return 0;
      const views = wide && !first
        ? [{ transform: start }, { transform: overview(), offset: .48 }, { transform: end }]
        : [{ transform: start }, { transform: end }];
      const duration = wide ? 1160 : 760;
      flight = world.animate(views, { duration, easing: "cubic-bezier(.45, 0, .18, 1)" });
      return duration;
    },
    demonstrate() {
      scenes[index].plate.demonstrate(true);
    }
  };
}
