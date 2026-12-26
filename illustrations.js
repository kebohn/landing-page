function drawIllustration(canvas, name) {
  const c = canvas.getContext("2d"),
    city = name === "flat-search",
    food = name === "recipe-planer";
  const rect = (x, y, w, h, col) => {
    c.fillStyle = col;
    c.fillRect(Math.floor(x), Math.floor(y), w, h);
  };
  const disc = (x, y, r, col) => {
    for (let j = -r; j <= r; j++) {
      let w = Math.round(Math.sqrt(r * r - j * j));
      rect(x - w, y + j, 2 * w + 1, 1, col);
    }
  };
  // Der Projektname sorgt bei jedem Aufruf für dasselbe Motiv.
  let seed = Array.from(name).reduce(
    (v, ch) => ((v * 31) % 65521) + ch.charCodeAt(0),
    217,
  );
  const rand = (n) => (seed = (seed * 16807) % 2147483647) % n;
  if (drawProject(name, { rect, disc, rand, c })) return;
  // Standardmotiv für weitere Projekte
  if (!city && !food) {
    const colors = [
      ["#25224b", "#7972ee", "#e9ceff"],
      ["#123e50", "#339da5", "#bffde8"],
      ["#502541", "#c15677", "#ffe9b4"],
      ["#182e65", "#477ccb", "#b7ebff"],
    ][seed % 4];
    rect(0, 0, 240, 96, colors[0]);
    for (let i = 0; i < 80; i++) rect(rand(240), rand(96), 1, 1, colors[1]);
    const cx = 86 + rand(65),
      cy = 43 + rand(10),
      radius = 22 + rand(11);
    disc(cx, cy, radius, colors[2]);
    for (let i = 0; i < 8; i++)
      rect(
        cx - radius,
        cy + i * 4,
        2 * radius + 1,
        1 + Math.floor(i / 3),
        colors[0],
      );
    for (let j = 0; j < 2; j++) {
      let phase = rand(40);
      for (let x = 0; x < 240; x++) {
        let y = Math.floor(
          67 + j * 12 + Math.sin((x + phase) / 21) * 9 + Math.sin(x / 7) * 3,
        );
        rect(x, y, 1, 96, j ? colors[0] : colors[1]);
        if (j) rect(x, y, 1, 1, colors[2]);
      }
    }
    return;
  }
  // Gemeinsamer Hintergrund für Zürich und den Rezeptplaner
  const sky = c.createLinearGradient(0, 0, 0, 80);
  sky.addColorStop(0, city ? "#969fea" : food ? "#ffbf95" : "#83c8ed");
  sky.addColorStop(1, city ? "#ffd3bd" : "#fff4bf");
  rect(0, 0, 240, 96, sky);
  disc(city ? 166 : 70, 34, 17, "#fff5cd");
  for (let x of [18, 87, 190]) {
    let y = 14 + rand(20);
    for (let i = 0; i < 5; i++)
      rect(x + i * 6, y - (i % 3) * 3, 11, 3 + (i % 3) * 3, "#ffffffaa");
  }
  for (let k = 0; k < 3; k++)
    for (let x = 0; x < 240; x++) {
      let y =
        44 +
        12 * k +
        8 * Math.sin(x / 22 + k * 3) +
        4 * Math.cos(x / 11) +
        rand(2);
      rect(
        x,
        y,
        1,
        96,
        city
          ? ["#a499ce", "#817ec2", "#575b9b"][k]
          : ["#bfbd70", "#85a35c", "#487f51"][k],
      );
    }
  if (city) {
    for (let x = -3; x < 240; x += 13) {
      let y = 53 + rand(14);
      rect(x, y, 12, 25, ["#ffbd91", "#e48880", "#ede0ca"][rand(3)]);
      for (let j = 0; j < 5; j++) rect(x + j, y - j, 12 - 2 * j, 1, "#674367");
      for (let i = 2; i < 12; i += 4)
        for (let j = y + 3; j < 73; j += 5)
          rect(x + i, j, 2, 3, rand(3) ? "#544774" : "#fff9b4");
    }
    for (let x of [64, 78, 138]) {
      let y = x === 138 ? 29 : 39;
      rect(x, y, 10, 40, "#ffdea7");
      rect(x + 2, y + 4, 2, 6, "#594064");
      rect(x + 6, y + 4, 2, 6, "#594064");
      for (let j = 0; j < 6; j++)
        rect(x - 1 + j, y - j * 4, 12 - 2 * j, 4, "#314976");
      if (x === 138) disc(x + 5, y + 7, 3, "#fff6d8");
    }
    rect(0, 75, 240, 22, "#647dc3");
    for (let i = 0; i < 130; i++)
      rect(
        rand(240),
        76 + rand(20),
        2 + rand(9),
        1,
        rand(3) ? "#9da6de" : "#ffce99",
      );
    for (let x of [0, 14, 27, 208, 223, 237]) {
      disc(x, 69, 11, "#293660");
      disc(x - 3, 65, 8, "#46538a");
    }
  } else if (food) {
    rect(0, 69, 240, 27, "#f9dfae");
    for (let i = 0; i < 240; i += 14) rect(i, 69, 7, 27, "#efaf85");
    for (let i = 69; i < 96; i += 14) rect(0, i, 240, 7, "#e56b615e");
    for (let x of [62, 81, 161, 182]) {
      disc(x, 72, 11, "#b94138");
      disc(x - 1, 70, 10, "#f56141");
      rect(x - 6, 65, 4, 2, "#ffb380");
      rect(x - 4, 59, 9, 3, "#37723d");
      rect(x, 56, 2, 7, "#295335");
    }
    for (let i = 0; i < 5; i++)
      rect(151 + i * 3, 37 - i * 4, 6, 26 - i * 2, "#754230");
    rect(113, 28, 14, 10, "#353249");
    for (let j = 0; j < 6; j++)
      rect(87 + j * 5, 46 - j * 2, 66 - 10 * j, 3, "#e05831");
    rect(76, 56, 88, 7, "#483145");
    rect(87, 50, 66, 29, "#c53726");
    rect(87, 52, 61, 24, "#f25d34");
    rect(91, 55, 4, 17, "#ffad65");
    rect(84, 46, 72, 4, "#7e302b");
    rect(91, 79, 58, 3, "#7a3440");
    for (let x of [98, 116, 134])
      for (let j = 0; j < 14; j++)
        rect(x + 2 * Math.sin(j / 3), 22 - j, 3, 1, "#fff9df");
  }
}
// Jede Szene verwendet das gleiche 240 × 96 Pixel grosse Raster.
function drawProject(name, { rect, disc, rand, c }) {
  const ink = "#202043",
    paper = "#fff5ce",
    gold = "#ffbd4c",
    teal = "#56f5d0",
    blue = "#659bff",
    pink = "#ff718f";
  function line(x, y, u, v, color, width = 1) {
    const steps = Math.max(Math.abs(x - u), Math.abs(y - v), 1);
    for (let i = 0; i <= steps; i++)
      rect(
        Math.round(x + ((u - x) * i) / steps),
        Math.round(y + ((v - y) * i) / steps),
        width,
        width,
        color,
      );
  }
  function sky(top, bottom) {
    const gradient = c.createLinearGradient(0, 0, 0, 96);
    gradient.addColorStop(0, top);
    gradient.addColorStop(1, bottom);
    rect(0, 0, 240, 96, gradient);
    for (let i = 0; i < 85; i++) {
      const x = rand(240),
        y = rand(78);
      rect(x, y, 1, 1, paper);
      if (i % 12 === 0) {
        rect(x - 2, y, 5, 1, paper);
        rect(x, y - 2, 1, 5, paper);
      }
    }
  }
  function hills(colors) {
    colors.forEach((color, i) => {
      for (let x = 0; x < 240; x++)
        rect(
          x,
          65 + 12 * i + 8 * Math.sin(x / 24 + i * 5) + 4 * Math.sin(x / 9),
          1,
          60,
          color,
        );
    });
  }
  function box(x, y, w, h, color) {
    rect(x + 2, y, w - 4, h, ink);
    rect(x, y + 2, w, h - 4, ink);
    rect(x + 2, y + 2, w - 4, h - 4, color);
    rect(x + 3, y + 2, w - 6, 2, "#ffffff65");
  }
  function cloud(x, y, color) {
    disc(x - 17, y, 10, color);
    disc(x - 5, y - 7, 14, color);
    disc(x + 10, y - 5, 11, color);
    disc(x + 20, y, 9, color);
    rect(x - 18, y, 39, 10, color);
  }
  function screen(x, y, w, h) {
    rect(x + w / 2 - 5, y + h, 10, 6, ink);
    rect(x + w / 2 - 12, y + h + 5, 24, 3, ink);
    box(x, y, w, h, "#a4b2db");
    rect(x + 4, y + 4, w - 8, h - 8, ink);
  }
  function desk() {
    rect(0, 76, 240, 20, "#a75352");
    rect(0, 76, 240, 3, "#ffb076");
    for (let i = 0; i < 24; i++)
      rect(rand(240), 80 + rand(16), rand(25), 1, "#703c56");
    for (const x of [26, 209]) {
      for (let i = -2; i <= 2; i++) {
        line(x, 69, x + i * 6, 51 + Math.abs(i) * 5, "#226866", 3);
        disc(x + i * 6, 51 + Math.abs(i) * 5, 4, i % 2 ? "#53c482" : "#91dc80");
      }
      box(x - 8, 65, 19, 16, "#f58058");
    }
  }
  function robot() {
    rect(118, 16, 4, 13, ink);
    disc(120, 14, 5, ink);
    disc(120, 14, 3, pink);
    box(85, 36, 70, 16, blue);
    box(92, 24, 56, 37, paper);
    box(98, 31, 44, 24, ink);
    for (let x of [107, 129]) {
      rect(x, 37, 4, 8, teal);
      rect(x - 1, 37, 6, 2, teal);
    }
    rect(117, 48, 7, 2, teal);
    box(101, 60, 38, 22, blue);
  }
  switch (name) {
    case "graph-db": {
      sky("#151447", "#a24399");
      hills(["#683677", "#402866", ink]);
      const nodes = [
        [41, 46],
        [80, 22],
        [93, 64],
        [132, 37],
        [168, 18],
        [190, 52],
        [144, 71],
      ];
      for (const [a, b] of [
        [0, 1],
        [0, 2],
        [1, 2],
        [1, 3],
        [2, 3],
        [2, 6],
        [3, 4],
        [3, 5],
        [3, 6],
        [4, 5],
        [5, 6],
      ]) {
        line(...nodes[a], ...nodes[b], "#704cae", 4);
        line(...nodes[a], ...nodes[b], paper, 2);
      }
      nodes.forEach(([x, y], i) => {
        const r = i === 3 ? 13 : 9;
        disc(x, y, r + 2, ink);
        disc(x, y, r, "#734174");
        disc(x, y - 2, r - 2, [pink, teal, gold][i % 3]);
        disc(x - 3, y - 4, 2, paper);
      });
      break;
    }
    case "ki-unterricht":
      sky("#343364", "#e48d91");
      box(37, 5, 166, 62, "#be8050");
      rect(42, 10, 156, 52, "#205456");
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 2; j++) {
          line(53, 20 + i * 14, 74, 27 + j * 14, "#75ceab");
          disc(53, 20 + i * 14, 3, paper);
          disc(74, 27 + j * 14, 3, gold);
        }
      for (let i = 0; i < 4; i++)
        rect(164, 23 + i * 7, 12 + rand(16), 2, paper);
      desk();
      robot();
      for (const dir of [-1, 1])
        for (let i = 0; i < 32; i++)
          rect(120 + dir * i, 74 - Math.sin(i / 12) * 6, 1, 11, paper);
      rect(119, 74, 3, 11, "#e5ab6a");
      break;
    case "network-simulation":
      sky("#24245b", "#fc8793");
      disc(172, 44, 17, "#ffe29c");
      for (let x = 0; x < 240; x += 12) {
        let h = rand(30) + 18;
        rect(x, 96 - h, 11, h, "#533575");
        for (let j = 99 - h; j < 96; j += 6) rect(x + 3, j, 4, 2, gold);
      }
      rect(0, 83, 240, 13, ink);
      for (const x of [27, 173]) {
        screen(x, 49, 40, 26);
        line(x + 10, 61, x + 15, 65, teal, 2);
        line(x + 15, 65, x + 26, 55, teal, 2);
        line(x + 20, 83, 120, 83, teal, 2);
        for (let j = 0; j < 3; j++)
          rect((x < 100 ? 70 : 142) + j * 12, 81, 6, 5, gold);
      }
      rect(119, 72, 3, 12, teal);
      for (const x of [100, 138]) rect(x, 43, 3, 23, ink);
      box(93, 59, 54, 15, "#bae2ff");
      for (let x = 102; x < 135; x += 7) rect(x, 65, 4, 4, ink);
      for (let r of [10, 18, 26])
        for (let x = -r; x <= r; x++)
          rect(119 + x, 43 - r * 1.2 + (x * x) / (2 * r), 3, 3, teal);
      disc(120, 40, 4, teal);
      break;
    case "sqlite-online-db":
      sky("#132942", "#277b9a");
      for (let x = 0; x < 240; x += 12) rect(x, 0, 1, 96, "#ffffff18");
      for (let y = 0; y < 96; y += 12) rect(0, y, 240, 1, "#ffffff18");
      screen(92, 11, 99, 64);
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 3; j++) {
          const x = 105 + j * 25,
            y = 23 + i * 11;
          rect(x, y, 23, 9, i === 0 ? teal : "#384674");
          if (i) rect(x + 3, y + 3, 6 + rand(12), 2, j === 0 ? gold : paper);
        }
      for (let y of [60, 44, 28])
        for (let x = -27; x <= 27; x++) {
          const h = Math.round(8 * Math.sqrt(1 - (x * x) / 729));
          rect(72 + x, y - h, 1, 18 + 2 * h, ink);
          rect(72 + x, y - h, 1, 15 + 2 * h, x < -15 ? "#508aff" : "#3354ba");
          rect(72 + x, y - h, 1, 2 * h + 1, "#90eaff");
        }
      for (let y of [36, 52, 68]) rect(84, y, 5, 3, teal);
      break;
    case "hivemq-cloud-example":
      sky("#4089bf", "#ffda83");
      hills(["#74ac6a", "#398473", "#1e5358"]);
      cloud(119, 35, "#c8d6ea");
      cloud(119, 32, paper);
      for (const x of [54, 182]) {
        for (let j = 0; j < 5; j++)
          rect(x + (x < 100 ? 1 : -1) * j * 7, 50 - j * 4, 4, 3, paper);
        disc(x - 6, 47, 7, paper);
        disc(x + 5, 45, 7, paper);
        box(x - 13, 51, 27, 17, gold);
        for (let i = -6; i <= 4; i += 8) rect(x + i, 53, 4, 13, ink);
        rect(x + 8, 56, 2, 3, ink);
      }
      for (let y = 53; y <= 77; y += 8)
        box(96 + (77 - y) / 2, y, 48 - (77 - y), 11, gold);
      disc(120, 80, 6, ink);
      for (const x of [11, 28, 79, 165, 213, 230]) {
        rect(x, 77, 2, 20, "#76bb49");
        disc(x, 76, 5, paper);
        disc(x, 76, 2, gold);
      }
      break;
    case "bash-exercises":
      sky("#31235b", "#c07092");
      desk();
      screen(69, 10, 101, 59);
      line(85, 29, 97, 39, teal, 3);
      line(97, 39, 85, 49, teal, 3);
      rect(106, 48, 20, 4, teal);
      box(78, 80, 85, 10, "#999abb");
      for (let x = 83; x < 160; x += 6) rect(x, 83, 4, 3, ink);
      break;
    case "ki-radiologie-slides":
    case "radiology-workflow-simulator":
      sky("#2c4876", "#64c6ca");
      rect(0, 79, 240, 20, "#345882");
      screen(28, 26, 47, 44);
      for (let d of [-1, 1])
        for (let j = 0; j < 6; j++)
          line(51 + d * 2, 38 + j * 4, 51 + d * 13, 42 + j * 4, teal, 2);
      if (name === "ki-radiologie-slides") robot();
      else {
        disc(124, 47, 38, ink);
        disc(124, 47, 35, paper);
        disc(124, 47, 25, blue);
        disc(124, 47, 21, ink);
      }
      box(143, 61, 70, 9, teal);
      rect(191, 70, 9, 14, ink);
      break;
    case "faas-playground":
    case "k8s_example":
    case "terraform_example":
      sky("#263877", "#c87dd4");
      hills(["#653798", "#3e2764", ink]);
      cloud(62, 36, paper);
      cloud(177, 42, paper);
      if (name === "faas-playground") {
        for (let i = 0; i < 27; i++) {
          rect(122 - i, 16 + i, 17, 1, gold);
          rect(122 - i, 42 + i, 17 - Math.floor(i * 0.6), 1, gold);
        }
        rect(97, 40, 42, 5, gold);
      } else if (name === "k8s_example") {
        disc(120, 45, 31, blue);
        disc(120, 45, 23, paper);
        disc(120, 45, 19, blue);
        for (let i = 0; i < 8; i++)
          line(
            119,
            44,
            119 + 27 * Math.sin((i * Math.PI) / 4),
            44 + 27 * Math.cos((i * Math.PI) / 4),
            paper,
            3,
          );
        disc(120, 45, 7, paper);
      } else
        for (let i = 0; i < 3; i++)
          for (let x = -31; x <= 31; x++) {
            rect(120 + x, 16 + i * 16 + Math.abs(x) / 2, 1, 12, "#6534aa");
            rect(120 + x, 16 + i * 16 + Math.abs(x) / 2, 1, 4, "#cfadff");
          }
      break;
    case "latex-vorlage-maturitaetsarbeit":
      sky("#864454", "#feb878");
      desk();
      box(86, 6, 68, 81, paper);
      rect(99, 20, 42, 5, ink);
      for (let i = 0; i < 9; i++)
        rect(96, 35 + 4 * i, 30 + rand(18), 2, "#9d7972");
      line(144, 72, 178, 26, ink, 7);
      line(145, 72, 179, 26, gold, 5);
      break;
    default:
      return false;
  }
  return true;
}
