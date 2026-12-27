// Shows the model's real scores for the 574 test scans (tumor-data.js comes from the notebook).
const { truth, score, sample } = window.TUMOR;
let cut = 0.5, tab = "All", current = sample[0];
const says = (i) => score[i - 1] >= cut, isTumour = (i) => truth[i - 1] === 1, wrong = (i) => says(i) !== isTumour(i);
const word = (t) => t ? "Tumour" : "No tumour";
const tabs = { All: () => true, Right: (i) => !wrong(i), Wrong: wrong };

function drawList() {
  $("#tabs").innerHTML = Object.keys(tabs).map((t) => `<button type="button" aria-pressed="${t === tab}">${t}</button>`).join("");
  const shown = sample.filter(tabs[tab]);
  $("#thumbs").innerHTML = shown.length ? shown.map((i) => `<button type="button" data-i="${i}" aria-pressed="${i === current}" aria-label="Scan ${i}"><img src="scans/${i}.jpg" alt=""></button>`).join("") : "<p>No scans here at this cut-off.</p>";
}
function drawScan() {
  const s = score[current - 1], t = says(current);
  $("#v").textContent = "Scan " + current; $("#scan").src = `scans/${current}.jpg`; $("#scan").alt = `Brain MRI scan ${current}`;
  $("#answer").textContent = word(t); $("#answer").className = t ? "tumour" : "";
  $("#fill").style.width = pct(s); $("#mark").style.left = pct(cut);
  $("#score").textContent = `Score ${s.toFixed(2)}, cut-off ${cut.toFixed(2)}`;
  $("#truth").textContent = word(isTumour(current)); $("#right").textContent = wrong(current) ? "Wrong" : "Right";
}
function drawResults() {
  const n = { tp: 0, tn: 0, fp: 0, fn: 0 };
  truth.forEach((t, k) => n[t ? (score[k] >= cut ? "tp" : "fn") : (score[k] >= cut ? "fp" : "tn")]++);
  for (const k in n) $("#" + k).textContent = n[k];
  $("#sens").textContent = pct(n.tp / (n.tp + n.fn)); $("#spec").textContent = pct(n.tn / (n.tn + n.fp)); $("#miss").textContent = n.fp + n.fn;
  $("#cut-out").textContent = cut.toFixed(2);
  // Share of each group in ten score bands, so the small healthy group stays visible.
  const bins = [0, 1].map((g) => { const b = Array(10).fill(0); truth.forEach((t, k) => { if (t === g) b[Math.min(9, Math.floor(score[k] * 10))]++; }); return b; });
  const total = bins.map((b) => b.reduce((a, c) => a + c)), X = (v) => 44 + v * 506, Y = (v) => 156 - v * 140;
  let out = [0, .5, 1].map((v) => `<line x1="44" x2="550" y1="${Y(v)}" y2="${Y(v)}" stroke="#26344F"/><text x="38" y="${Y(v) + 4}" text-anchor="end">${pct(v)}</text>`).join("");
  for (let b = 0; b < 10; b++) for (const g of [0, 1]) {
    const v = bins[g][b] / total[g], h = v * 140;
    out += `<rect x="${X(b / 10) + 4 + (g ? 22 : 0)}" y="${156 - h}" width="20" height="${h}" rx="2" fill="var(--${g ? "tumour" : "clear"})" data-tip="${bins[g][b]} of ${total[g]} ${g ? "tumour" : "healthy"} scans score ${(b / 10).toFixed(1)} to ${((b + 1) / 10).toFixed(1)}"/>`;
  }
  for (const v of [0, .2, .4, .6, .8, 1]) out += `<text x="${X(v)}" y="175" text-anchor="${v === 1 ? "end" : "middle"}">${v}</text>`;
  $("#hist").innerHTML = out + `<line x1="${X(cut)}" x2="${X(cut)}" y1="8" y2="156" stroke="#EAF0FA" stroke-width="2" stroke-dasharray="4 3"/>`;
}
$("#tabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { tab = b.textContent; drawList(); [...$("#tabs").children].find((x) => x.textContent === tab).focus(); } });
$("#thumbs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $("#thumbs [aria-pressed=true]")?.setAttribute("aria-pressed", "false"); b.setAttribute("aria-pressed", "true"); current = +b.dataset.i; drawScan(); });
$("#cut").addEventListener("input", (e) => { cut = +e.target.value; drawList(); drawScan(); drawResults(); });
const view = () => { $("#scan").style.transform = `scale(${$("#zoom").value})`; $("#scan").style.filter = `brightness(${$("#light").value})`; };
$("#zoom").addEventListener("input", view); $("#light").addEventListener("input", view);
drawList(); drawScan(); drawResults();
