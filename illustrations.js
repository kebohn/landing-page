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
