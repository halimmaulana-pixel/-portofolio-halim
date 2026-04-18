// Navbar: tambah class .scrolled saat scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Data artikel blog
const articles = [
  {
    emoji: '🚀',
    gradient: 'linear-gradient(135deg, #7C3AED, #a78bfa)',
    title: 'Membangun REST API dengan Node.js dan Express',
    excerpt: 'Panduan lengkap membuat API yang clean, scalable, dan siap production dari nol.',
    date: '12 Apr 2026',
    url: '#',
  },
  {
    emoji: '🎨',
    gradient: 'linear-gradient(135deg, #EC4899, #f9a8d4)',
    title: 'CSS Modern: Tips Animasi yang Smooth dan Efisien',
    excerpt: 'Rahasia di balik animasi web yang halus tanpa membebani performa browser.',
    date: '05 Mar 2026',
    url: '#',
  },
  {
    emoji: '💡',
    gradient: 'linear-gradient(135deg, #F59E0B, #fde68a)',
    title: 'Kenapa Saya Beralih ke TypeScript Setelah 3 Tahun',
    excerpt: 'Cerita perjalanan dari JavaScript murni ke TypeScript dan apa yang berubah.',
    date: '20 Jan 2026',
    url: '#',
  },
];

// Render blog cards ke DOM
function renderBlogCards() {
  const grid = document.getElementById('blogGrid');
  grid.innerHTML = articles
    .map(
      (a, i) => `
    <article class="blog-card" style="transition-delay: ${i * 0.12}s">
      <div class="card-thumb" style="background: ${a.gradient}">${a.emoji}</div>
      <div class="card-body">
        <p class="card-date">${a.date}</p>
        <h3 class="card-title">${a.title}</h3>
        <p class="card-excerpt">${a.excerpt}</p>
        <a href="${a.url}" class="card-link">Baca &rarr;</a>
      </div>
    </article>
  `
    )
    .join('');

  observeCards();
}

// Intersection Observer: fade-in cards saat masuk viewport
function observeCards() {
  const cards = document.querySelectorAll('.blog-card');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  cards.forEach((card) => observer.observe(card));
}

renderBlogCards();
