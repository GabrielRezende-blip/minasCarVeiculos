// ─── NAV SCROLL ──────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// ─── MOBILE MENU ─────────────────────────
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

// ─── FADE IN OBSERVER ────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ─── ESTOQUE DATA ─────────────────────────
const carros = [
  { id: 1, nome: 'Toyota Corolla XEi',    ano: 2022, km: '44.000 km', preco: 'R$ 142.000', cat: 'sedans',  img: 'corollaxeifrente.webp', cambio: 'Automático', cor: 'Prata'   },
  { id: 2, nome: 'Honda HR-V EXL',         ano: 2021, km: '52.000 km', preco: 'R$ 128.500', cat: 'suvs',    img: 'https://s3.amazonaws.com/altimus2.arquivos.prod/ae327e70-5b88-4a75-b596-e71d295c7d4f/fotos/veiculo/c290a85c979d435fb0703c7d9030a098_1713459000855.jpeg', cambio: 'Automático', cor: 'Prata'    },
  { id: 3, nome: 'Volkswagen Golf GTI',    ano: 2020, km: '67.000 km', preco: 'R$ 134.900', cat: 'hatches', img: 'https://miamiimports.com.br/wp-content/uploads/2024/05/VW-GOLF-GTI-2025-DIANTEIRA-ESQUERDA.png', cambio: 'Automático', cor: 'Vermelho'    },
  { id: 4, nome: 'Ford Ranger XLS',        ano: 2022, km: '39.000 km', preco: 'R$ 198.000', cat: 'pickups', img: 'https://weudealerimagesprd.blob.core.windows.net/br1001/product/file/ford-brasil-nova-geracao-ranger-xls-4x4-billboard-110823.jpg', cambio: 'Manual',     cor: 'Preto'    },
  { id: 5, nome: 'Jeep Renegade Sport',    ano: 2023, km: '18.000 km', preco: 'R$ 112.000', cat: 'suvs',    img: 'https://p2.trrsf.com/image/fget/cf/940/0/images.terra.com/2019/09/24/renegade-sport-7.jpg', cambio: 'Automático', cor: 'Vermelho' },
  { id: 6, nome: 'Hyundai HB20 1.6',       ano: 2021, km: '48.000 km', preco: 'R$ 68.900',  cat: 'hatches', img: 'https://s2-autoesporte.glbimg.com/t1QXM7zwKIVttTzkxbOMx2rBvks=/0x0:2000x1125/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_cf9d035bf26b4646b105bd958f32089d/internal_photos/bs/2021/a/D/qnVDm0QwaB8rYetFv6EA/hyundai-hb20-1.6-evolution-2021-dianteira-movimento.jpeg', cambio: 'Automático', cor: 'Vermelho'     },
  { id: 7, nome: 'Volkswagen Virtus GTS',  ano: 2022, km: '31.000 km', preco: 'R$ 98.500',  cat: 'sedans',  img: 'https://cdn.motor1.com/images/mgl/K9zLl/s3/volkswagen-virtus-gts.jpg', cambio: 'Automático', cor: 'Branco' },
  { id: 8, nome: 'Toyota Hilux SRV',       ano: 2021, km: '74.000 km', preco: 'R$ 199.000', cat: 'pickups', img: 'https://cdn.dealerspace.ai/saga/toyota-hilux-srv-cabine-dupla-4x4-motor-turbo-2.8-2024-preco-valor-motor-vale-a-pena-detalhes-saga-toyota.webp', cambio: 'Automático', cor: 'Vermelho'   },
  { id: 9, nome: 'Fiat Pulse Impetus',     ano: 2023, km: '14.000 km', preco: 'R$ 103.000', cat: 'suvs',    img: 'https://s2-autoesporte.glbimg.com/iD9w4yDuzGpp0CmsXlGTKWYI5Gk=/i.s3.glbimg.com/v1/AUTH_cf9d035bf26b4646b105bd958f32089d/internal_photos/bs/2024/4/s/DcjNAlSNejoqt7MFPS9A/fiat-pulse.jpg', cambio: 'CVT',        cor: 'Cinza'    },
];

// ─── RENDER ESTOQUE ───────────────────────
function renderCars(filter) {
  const grid = document.getElementById('estoqueGrid');
  const filtered = filter === 'todos' ? carros : carros.filter(c => c.cat === filter);
  grid.innerHTML = filtered.map(c => `
    <div class="estoque-card fade-in">
      <div class="estoque-img-wrap">
        <img class="estoque-img" src="${c.img}" alt="${c.nome}" loading="lazy">
      </div>
      <div class="estoque-info">
        <div class="estoque-name">${c.nome}</div>
        <div class="estoque-specs">
          <div class="spec"><span class="spec-label">Ano</span><span class="spec-val">${c.ano}</span></div>
          <div class="spec"><span class="spec-label">KM</span><span class="spec-val">${c.km}</span></div>
          <div class="spec"><span class="spec-label">Câmbio</span><span class="spec-val">${c.cambio}</span></div>
          <div class="spec"><span class="spec-label">Cor</span><span class="spec-val">${c.cor}</span></div>
        </div>
        <div class="estoque-bottom">
          <span class="estoque-price">${c.preco}</span>
          <a href="#contato" class="btn-sm">Ver detalhes</a>
        </div>
      </div>
    </div>
  `).join('');
  // Re-observar novos cards
  grid.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ─── FILTRO ESTOQUE ───────────────────────
function filterCars(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCars(cat);
}

// Carrega todos os carros ao iniciar
renderCars('todos');

// ─── FORMULÁRIO DE CONTATO ────────────────
function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  const originalText = btn.textContent;
  btn.textContent = 'Mensagem enviada ✓';
  btn.style.background = '#25D366';
  btn.style.color = '#fff';
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
    btn.style.color = '';
    e.target.reset();
  }, 3000);
}