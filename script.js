  /* ===== EDIT THESE THREE LINES FIRST ===== */
  const GITHUB   = "SamyakPandit";
  const LINKEDIN = "https://www.linkedin.com/in/samyak-pandit-6b51a532a/";
  const EMAIL    = "samyakpandit4@gmail.com";
  /* ======================================= */

  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("link-github").href = "https://github.com/" + GITHUB;
  ["link-github", "link-linkedin", "link-linkedin-2"].forEach(id => { document.getElementById(id).rel = "noopener noreferrer"; });
  document.getElementById("link-linkedin").href = LINKEDIN;
  document.getElementById("link-linkedin-2").href = LINKEDIN;
  document.getElementById("link-email").href = "mailto:" + EMAIL;

  /* Signal trace in the hero */
  (function () {
    const canvas = document.getElementById("trace");
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, t = 0;

    function size() {
      const dpr = window.devicePixelRatio || 1;
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function draw() {
      const color = getComputedStyle(document.documentElement).getPropertyValue("--trace").trim();
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.strokeStyle = color; ctx.globalAlpha = 0.55;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const p = x / w * Math.PI * 6 + t;
        const y = h / 2 + Math.sin(p) * h * 0.22 + Math.sin(p * 2.7 + 1) * h * 0.1 + Math.sin(p * 0.4) * h * 0.08;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.strokeStyle = "#17B67C"; ctx.globalAlpha = 0.4; ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const p = x / w * Math.PI * 4 - t * 1.4;
        const y = h * 0.62 + Math.sin(p) * h * 0.16 + Math.sin(p * 3.1) * h * 0.05;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
      if (!reduce) { t += 0.012; requestAnimationFrame(draw); }
    }
    size(); draw();
    window.addEventListener("resize", () => { size(); if (reduce) draw(); });
  })();

  /* Live GitHub data (public, no login needed) */
  (async function () {
    const note = document.getElementById("gh-note");
    try {
      const [uRes, rRes] = await Promise.all([
        fetch("https://api.github.com/users/" + GITHUB),
        fetch("https://api.github.com/users/" + GITHUB + "/repos?per_page=100&sort=updated")
      ]);
      if (!uRes.ok || !rRes.ok) throw new Error("GitHub request failed");
      const user = await uRes.json();
      const repos = (await rRes.json()).filter(r => !r.fork);

      document.getElementById("s-repos").textContent = user.public_repos;
      document.getElementById("s-followers").textContent = user.followers;
      document.getElementById("s-stars").textContent = repos.reduce((n, r) => n + r.stargazers_count, 0);
      document.getElementById("stats").hidden = false;

      const counts = {};
      repos.forEach(r => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1; });
      const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
      const total = entries.reduce((n, e) => n + e[1], 0);
      const palette = ["#1F5BFF", "#0E9F6E", "#E8A317", "#D6456B", "#7A5AF8", "#5B6B7B"];
      if (total) {
        const bar = document.getElementById("langbar");
        const legend = document.getElementById("legend");
        entries.forEach(([name, n], i) => {
          const seg = document.createElement("i");
          seg.style.width = (n / total * 100) + "%";
          seg.style.background = palette[i];
          bar.appendChild(seg);
          const li = document.createElement("li");
          li.style.setProperty("--c", palette[i]);
          li.textContent = name + " (" + Math.round(n / total * 100) + "%)";
          legend.appendChild(li);
        });
        document.getElementById("langs").hidden = false;
      }

      const list = document.getElementById("repos");
      repos.slice(0, 4).forEach(r => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = r.html_url; a.rel = "noopener noreferrer"; a.textContent = r.name;
        li.appendChild(a);
        if (r.description) {
          const s = document.createElement("span");
          s.textContent = r.description;
          li.appendChild(s);
        }
        list.appendChild(li);
      });
      note.hidden = true;
    } catch (e) {
      note.textContent = "Live stats are unavailable right now. See my work on GitHub: github.com/" + GITHUB;
    }
  })();

/* Rotating profile photo: put your pictures in a "photos" folder and list them here */
(function () {
  const PHOTOS = ["photos/photo1.jpeg", "photos/photo2.jpeg", "photos/photo3.jpeg"];
  const frame = document.getElementById("frame");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const load = src => new Promise(res => {
    const img = new Image();
    img.alt = "Portrait of Samyak Pandit";
    img.onload = () => res(img);
    img.onerror = () => res(null);
    img.src = src;
  });
  Promise.all(PHOTOS.map(load)).then(list => {
    const imgs = list.filter(Boolean);
    if (!imgs.length) return;               /* no photos yet: initials stay */
    document.getElementById("initials").hidden = true;
    imgs.forEach(i => frame.appendChild(i));
    let n = 0;
    imgs[0].classList.add("on");
    if (imgs.length < 2 || reduce) return;
    setInterval(() => {
      imgs[n].classList.remove("on");
      n = (n + 1) % imgs.length;
      imgs[n].classList.add("on");
    }, 4000);
  });
})();
