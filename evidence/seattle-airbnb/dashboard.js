// All 3,818 listings and the small ridge model come from the notebook (airbnb-data.js).
const { areas, rooms, rows, months, model, error } = window.AIRBNB;
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const median = (v) => { const s = [...v].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const steps = [[75, "#F0A79B", "under $75"], [125, "#DF6B6C", "$75 to 124"], [200, "#B02C4C", "$125 to 199"], [Infinity, "#5A1038", "$200 and up"]];
const colour = (p) => steps.find((s) => p < s[0])[1];
const roomName = (r) => r === "Entire home/apt" ? "Whole home" : r;
const options = (list, name = (x) => x) => list.map((x, i) => `<option value="${i}">${esc(name(x))}</option>`).join("");
$("#area").innerHTML = `<option value="">All areas</option>` + options(areas); $("#room").innerHTML = `<option value="">All rooms</option>` + options(rooms, roomName);
$("#c-area").innerHTML = options(areas); $("#c-area").value = areas.indexOf("Ballard"); $("#c-room").innerHTML = options(rooms, roomName);
$("#key").innerHTML = steps.map((s) => `<i style="background:${s[1]}"></i>${s[2]}`).join("");

const canvas = $("#map"), lat = rows.map((r) => r[4]), lon = rows.map((r) => r[5]);
const box = { s: Math.min(...lat), n: Math.max(...lat), w: Math.min(...lon), e: Math.max(...lon) };
let shown = [], spots = [];
function drawMap() {
  const W = canvas.clientWidth, H = canvas.clientHeight, k = Math.min(devicePixelRatio || 1, 2), g = canvas.getContext("2d");
  canvas.width = W * k; canvas.height = H * k; g.scale(k, k);
  // One degree of longitude is shorter than one of latitude this far north.
  const squeeze = Math.cos(47.6 * Math.PI / 180), scale = Math.min((W - 40) / ((box.e - box.w) * squeeze), (H - 40) / (box.n - box.s));
  const x = (v) => W / 2 + (v - (box.w + box.e) / 2) * squeeze * scale, y = (v) => H / 2 - (v - (box.s + box.n) / 2) * scale;
  g.fillStyle = "#EBDDD8"; rows.forEach((r) => { g.beginPath(); g.arc(x(r[5]), y(r[4]), 1.8, 0, 7); g.fill(); });
  spots = [...shown].sort((a, b) => a[3] - b[3]).map((r) => [x(r[5]), y(r[4]), r]);
  const size = shown.length > 1500 ? 3 : 4.5;
  spots.forEach(([a, b, r]) => { g.beginPath(); g.arc(a, b, size, 0, 7); g.fillStyle = colour(r[3]); g.fill(); g.lineWidth = .6; g.strokeStyle = "#fff"; g.stroke(); });
}
canvas.addEventListener("mousemove", (e) => {
  const b = canvas.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top; let best = null, d = 81;
  spots.forEach(([x, y, r]) => { const q = (x - mx) ** 2 + (y - my) ** 2; if (q <= d) { d = q; best = r; } });
  if (best) canvas.dataset.tip = `${money(best[3])}, ${roomName(rooms[best[1]]).toLowerCase()} for ${best[2]} in ${areas[best[0]]}${best[6] === null ? "" : `, rated ${best[6]}/100`}`; else delete canvas.dataset.tip;
});
function draw() {
  const a = $("#area").value, r = $("#room").value, n = +$("#guests").value, fits = (x) => (r === "" || x[1] === +r) && x[2] >= n;
  shown = rows.filter((x) => fits(x) && (a === "" || x[0] === +a));
  const rated = shown.filter((x) => x[6] !== null);
  $("#kpis").innerHTML = [["Listings", shown.length.toLocaleString("en-US")], ["Median price", shown.length ? money(median(shown.map((x) => x[3]))) : "None"], ["Median guests", shown.length ? median(shown.map((x) => x[2])) : "None"], ["Median rating", rated.length ? median(rated.map((x) => x[6])) : "None"]].map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join("");
  // Areas with fewer than 10 matching homes are left out, because their median jumps around.
  const list = areas.map((t, i) => { const p = rows.filter((x) => fits(x) && x[0] === i).map((x) => x[3]); return [t, p.length, p.length >= 10 ? median(p) : 0, i]; }).filter((x) => x[2]).sort((p, q) => q[2] - p[2]);
  let top = list.slice(0, 7); const pick = list.find((x) => a !== "" && x[3] === +a); if (pick && !top.includes(pick)) top[6] = pick;
  const max = Math.max(1, ...top.map((x) => x[2]));
  $("#bars").innerHTML = top.map((x) => `<div class="${a === "" ? (x === top[0] ? "top1" : "") : x[3] === +a ? "top1" : ""}" data-tip="${esc(x[0])}: ${x[1]} listings"><span>${esc(x[0])}</span><i style="width:${x[2] / max * 100}%"></i><span>${money(x[2])}</span></div>`).join("") || "<p>Fewer than 10 homes match in every area.</p>";
  drawMap();
}
(function () {
  const Y = (v) => 100 - v * 1000, names = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" "), best = Math.max(...months);
  $("#year").innerHTML = [-.05, 0, .05].map((v) => `<line x1="42" x2="418" y1="${Y(v)}" y2="${Y(v)}" stroke="${v ? "#F0D9D2" : "#331425"}"/><text x="36" y="${Y(v) + 4}" text-anchor="end">${v > 0 ? "+" : ""}${v * 100}%</text>`).join("") + months.map((m, i) => { const v = m - 1, h = Math.abs(v) * 1000; return `<rect x="${49 + i * 31}" y="${v > 0 ? Y(v) : 100}" width="22" height="${h}" rx="2" fill="${m === best ? "#D43A50" : "#4B1736"}" data-tip="${names[i]}: ${v > 0 ? "+" : ""}${(v * 100).toFixed(1)}%"/><text x="${60 + i * 31}" y="196" text-anchor="middle">${names[i][0]}</text>`; }).join("");
})();
window.suggest = (area, room, guests, beds, baths) => { const w = model.weights; return Math.exp(model.bias + w.accommodates * guests + w.bedrooms * beds + w.bathrooms * baths + w["area_" + area] + w["room_type_" + room]); };
function calculate() {
  const v = (id) => +$("#c-" + id).value; ["guests", "beds", "baths"].forEach((k) => { $("#o-" + k).textContent = v(k); });
  $("#price").innerHTML = `<strong>${money(window.suggest(areas[v("area")], rooms[v("room")], v("guests"), v("beds"), v("baths")))}</strong>a night. Half of the guesses are within $${error}.`;
}
$("#filters").addEventListener("change", draw); $("#filters").addEventListener("reset", () => setTimeout(draw)); $(".calc").addEventListener("input", calculate); addEventListener("resize", drawMap);
draw(); calculate();
