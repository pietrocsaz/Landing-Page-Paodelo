/* ===========================
   PÃO DE LÓ - SCRIPT
   Funcionalidades & Animações
   =========================== */

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar sections e cards
document.querySelectorAll('section, .sobre-card, .lanche-card, .produto-item, .testimonio-card, .contato-card').forEach(el => {
    observer.observe(el);
});

// ========== HOVER EFFECTS ==========
document.querySelectorAll('.sobre-card, .lanche-card, .produto-item, .testimonio-card, .contato-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// ========== NAVBAR ATIVA ==========
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ========== CONTADOR ANIMADO PARA LANCHES ==========
const animateNumbers = () => {
    const cards = document.querySelectorAll('.lanche-price');
    cards.forEach(card => {
        const finalText = card.textContent;
        const isInView = card.getBoundingClientRect().top < window.innerHeight;
        if (isInView && !card.hasAttribute('data-animated')) {
            card.setAttribute('data-animated', 'true');
            // Adiciona uma pequena animação de escala
            card.style.animation = 'pulse 0.6s ease';
        }
    });
};

window.addEventListener('scroll', animateNumbers);
animateNumbers();

// ========== EFEITO PARALLAX SUTIL ==========
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const pixels = window.pageYOffset;
            const hero = document.querySelector('.hero');
            
            if (hero) {
                hero.style.backgroundPosition = `0 ${pixels * 0.5}px`;
            }
            
            ticking = false;
        });
        ticking = true;
    }
});

// ========== VALIDAÇÃO DE LINKS ==========
document.querySelectorAll('a[href*="instagram"]').forEach(link => {
    link.addEventListener('click', function() {
        // Garantir que abre em nova aba
        this.target = '_blank';
        this.rel = 'noopener noreferrer';
    });
});

// ========== EASTER EGG ==========
let konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'];
let konamiIndex = 0;

document.addEventListener('keydown', function(e) {
    if (e.key === konami[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konami.length) {
            document.body.style.filter = 'drop-shadow(0 0 20px rgba(212, 175, 55, 0.5))';
            setTimeout(() => {
                document.body.style.filter = 'none';
            }, 1000);
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

// ========== INICIALIZAÇÃO ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log('🥖 Bem-vindo ao Pão de Ló - Landing Page carregada com sucesso!');
    
    // Adicionar classe de carregamento
    document.body.classList.add('loaded');
});

// ========== FUNÇÃO DE LOG ==========
console.log('%c🥖 Pão de Ló', 'font-size: 24px; color: #D4AF37; font-weight: bold; font-family: serif;');
console.log('%cPadaria Artesanal em Abdon Batista, SC', 'font-size: 14px; color: #8B6F47;');
console.log('%c@padaria_paode_ló', 'font-size: 12px; color: #D4AF37; font-style: italic;');
