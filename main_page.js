// 🎵 Background Music
const audio = document.getElementById('bg-music');

function startMusic() {
  audio.play();
  document.removeEventListener('mousemove', startMusic);
  document.removeEventListener('click', startMusic);
}

document.addEventListener('mousemove', startMusic);
document.addEventListener('click', startMusic);

// 🍔 Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

// 🌗 Dark Mode Toggle
const btn = document.querySelector('.toggle-btn2');
const box2 = document.getElementById('box2');
const text = document.getElementById('text');
const skyImg = document.querySelector('.sky-image');
const cloudsImg = document.querySelector('.clouds'); // ✅ matches HTML
const audioLight = document.getElementById('bg-music');
const audioDark = document.getElementById('bg-music-dark');

let isToggled = false;

btn.addEventListener('click', () => {
  document.body.classList.toggle("dark-mode");
  btn.classList.add("move");

  setTimeout(() => {
    btn.classList.remove("move");
  }, 500);

  // 🎨 Box & Text color
  if (!isToggled) {
    box2.style.backgroundColor = 'gray';
    text.style.color = 'white';
  } else {
    box2.style.backgroundColor = 'white';
    text.style.color = 'black';
  }

  // 🎧 Audio toggle
  if (!isToggled) {
    if (audioLight) audioLight.pause();
    if (audioDark) {
      audioDark.currentTime = 0;
      audioDark.play().catch(() => {});
    }
  } else {
    if (audioDark) audioDark.pause();
    if (audioLight) {
      audioLight.currentTime = 0;
      audioLight.play().catch(() => {});
    }
  }

  // 🌤️ Clouds + Sky image transition
  if (skyImg) {
    skyImg.classList.add('fade-out');
    setTimeout(() => {
      // ✅ swapped: dark mode now uses light sky
      skyImg.src = !isToggled
        ? "sky.WebP"
        : "dark_sky.png";
      skyImg.classList.remove('fade-out');
    }, 400);
  }

  if (cloudsImg) {
    cloudsImg.classList.add('fade-out');
    setTimeout(() => {
      // ✅ swapped: dark mode now uses light clouds
      cloudsImg.src = !isToggled
        ? "clouds.WebP"
        : "dark_clouds.png";
      cloudsImg.classList.remove('fade-out');
    }, 400);
  }

  isToggled = !isToggled;
});





  const slides = document.querySelector('.slides');
  const slide = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  const dots = document.querySelectorAll('.dot');

  let index = 0;

  function showSlide(i) {
    if (i < 0) index = slide.length - 1;
    if (i >= slide.length) index = 0;

    slides.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
  }

  nextBtn.addEventListener('click', () => {
    index++;
    showSlide(index);
  });

  prevBtn.addEventListener('click', () => {
    index--;
    showSlide(index);
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      index = i;
      showSlide(index);
    });
  });

  // Auto-slide (optional – remove if you don't want it)
  setInterval(() => {
    index++;
    showSlide(index);
  }, 6000);


