function playVideo(videoId) {
  const modal = document.getElementById("videoModal");
  const player = document.getElementById("modalPlayer");

  player.src = "https://www.youtube.com/embed/" + videoId + "?autoplay=1";
  modal.style.display = "flex";
}

function closeVideo() {
  const modal = document.getElementById("videoModal");
  const player = document.getElementById("modalPlayer");

  modal.style.display = "none";
  player.src = "";
}

// ================= CATEGORY =================
const buttons = document.querySelectorAll('.category-bar button');
const sections = document.querySelectorAll('.row');
const titles = document.querySelectorAll('.title');

// FUNCTION FILTER (BIAR GA DUPLIKAT LOGIC)
function showCategory(index) {

  // tombol aktif
  buttons.forEach(b => b.classList.remove('active'));
  buttons[index].classList.add('active');

  // SEMUA
  if (index === 0) {
    sections.forEach(sec => sec.style.display = 'flex');
    titles.forEach(t => t.style.display = 'none');
  } 
  // KATEGORI LAIN
  else {
    sections.forEach((sec, i) => {
      if (i === index - 1) {
        sec.style.display = 'flex';
        titles[i].style.display = 'block';
      } else {
        sec.style.display = 'none';
        titles[i].style.display = 'none';
      }
    });
  }
}

// EVENT CLICK
buttons.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    showCategory(index);
  });
});

// DEFAULT LANGSUNG "SEMUA"
showCategory(0); 

// ================= SEARCH (FIX) =================
const searchInput = document.getElementById("search");

searchInput.addEventListener("input", function () {
  const keyword = this.value.toLowerCase();
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const title = card.querySelector("p");

    const match = title &&
      title.innerText.toLowerCase().includes(keyword);

    // kalau ada keyword → filter
    if (keyword) {
      card.style.display = match ? "block" : "none";
    } 
    // kalau kosong → balik normal (ikut kategori)
    else {
      card.style.display = "block";
    }
  });
});