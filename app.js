// Replace this sample catalog with titles and artwork you are authorized to use.
// Add a licensed MP4/HLS URL in videoUrl to enable playback for that title.
const anime = [
  { title:"Eclipse of the Azure", genre:"Fantasy", audio:["Hindi","Japanese"], status:"New", year:"2026", description:"A young explorer discovers a hidden world beyond the city lights.", poster:"", videoUrl:"" },
  { title:"Crimson Horizon", genre:"Action", audio:["Japanese","English"], status:"New", year:"2026", description:"A team of unlikely allies faces a mysterious new threat.", poster:"", videoUrl:"" },
  { title:"The Last Star Garden", genre:"Adventure", audio:["Hindi","Japanese"], status:"Hindi dub", year:"2026", description:"A quiet journey across strange worlds and forgotten memories.", poster:"", videoUrl:"" },
  { title:"Paper Moon Academy", genre:"Drama", audio:["Japanese"], status:"Ongoing", year:"2025", description:"Friendship and ambition collide at an unusual academy.", poster:"", videoUrl:"" },
  { title:"Midnight Bento Club", genre:"Comedy", audio:["Hindi","Japanese"], status:"Hindi dub", year:"2026", description:"A late-night food club turns everyday life into an adventure.", poster:"", videoUrl:"" },
  { title:"Wildfire Protocol", genre:"Action", audio:["English","Japanese"], status:"Ongoing", year:"2025", description:"A high-stakes race to protect a city from a growing mystery.", poster:"", videoUrl:"" },
  { title:"Beyond the Glass Sea", genre:"Adventure", audio:["Hindi"], status:"New", year:"2026", description:"A voyage across a sea that reflects a different sky.", poster:"", videoUrl:"" },
  { title:"Wisteria Requiem", genre:"Fantasy", audio:["Japanese","English"], status:"Ongoing", year:"2025", description:"An old promise awakens in a kingdom of floating gardens.", poster:"", videoUrl:"" }
];

const grid = document.querySelector("#animeGrid");
const search = document.querySelector("#searchInput");
const language = document.querySelector("#languageFilter");
const genre = document.querySelector("#genreFilter");
const dialog = document.querySelector("#watchDialog");

function render() {
  const q = search.value.trim().toLowerCase();
  const lang = language.value;
  const gen = genre.value;
  const filtered = anime.filter(item =>
    item.title.toLowerCase().includes(q) &&
    (lang === "all" || item.audio.includes(lang)) &&
    (gen === "all" || item.genre === gen)
  );
  grid.innerHTML = "";
  if (!filtered.length) {
    grid.innerHTML = '<p class="muted">No titles match those filters yet.</p>';
    return;
  }
  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "anime-card";
    const poster = item.poster
      ? `<img src="${escapeAttr(item.poster)}" alt="${escapeAttr(item.title)} poster" loading="lazy">`
      : `<span class="poster-fallback">${escapeHtml(item.title.split(" ").map(w=>w[0]).slice(0,2).join(""))}</span>`;
    card.innerHTML = `<div class="poster">${poster}<span class="poster-tag">${escapeHtml(item.status)}</span></div><h3 class="card-title">${escapeHtml(item.title)}</h3><p class="card-sub">${escapeHtml(item.genre)} · ${escapeHtml(item.year)} · ${escapeHtml(item.audio.join(", "))}</p>`;
    card.addEventListener("click", () => openTitle(item));
    grid.appendChild(card);
  });
}
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function escapeAttr(s) { return escapeHtml(s); }
function openTitle(item) {
  document.querySelector("#dialogTitle").textContent = item.title;
  document.querySelector("#dialogDescription").textContent = item.description;
  document.querySelector("#dialogMeta").textContent = `${item.genre.toUpperCase()} · ${item.audio.join(" / ").toUpperCase()}`;
  const frame = document.querySelector("#playerFrame");
  frame.innerHTML = "";
  if (item.videoUrl) {
    const video = document.createElement("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.src = item.videoUrl;
    frame.appendChild(video);
  } else {
    frame.innerHTML = '<div class="player-placeholder"><span class="play-symbol">▶</span><p>No licensed video has been added for this title yet.</p></div>';
  }
  dialog.showModal();
}
[search, language, genre].forEach(el => el.addEventListener("input", render));
document.querySelector("#closeDialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
document.querySelector("#year").textContent = new Date().getFullYear();
document.querySelector("#searchToggle").addEventListener("click", () => {
  document.querySelector("#catalog").scrollIntoView({behavior:"smooth"});
  setTimeout(() => search.focus(), 350);
});
render();
