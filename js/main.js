/* ============================================
   RESIDENT EVIL - JAVASCRIPT
   Interactive Features & Game Data
   ============================================ */

// ============================================
// GAME DATA
// ============================================
const gamesData = {
    re1: {
        title: "Resident Evil (1996)",
        subtitle: "O Clássico que Definiu o Gênero",
        description: "O jogo original que revolucionou o survival horror. A equipe S.T.A.R.S. Bravo investiga casos misteriosos nas montanhas Arklay e desaparece. A equipe Alpha é enviada para resgatá-los, mas encontram algo muito pior na Mansão Spencer.",
        features: [
            "Introdução dos icônicos zumbis e Hunters",
            "Primeira aparição do Tyrant T-002",
            "Puzzles complexos e atmosfera opressiva",
            "Munição e recursos extremamente limitados",
            "Múltiplos finais baseados nas escolhas do jogador"
        ],
        platforms: "PlayStation, PC, Saturn, GameCube, DS",
        director: "Shinji Mikami",
        protagonists: "Chris Redfield, Jill Valentine"
    },
    re2: {
        title: "Resident Evil 2 (1998)",
        subtitle: "Terror em Raccoon City",
        description: "Leon S. Kennedy chega em seu primeiro dia como policial em Raccoon City, enquanto Claire Redfield procura por seu irmão Chris. Ambos descobrem que a cidade foi consumida por um surto do T-Virus, transformando todos em zumbis.",
        features: [
            "Sistema Zapping com 4 cenários diferentes",
            "Introdução de criaturas icônicas como Lickers",
            "O implacável Tyrant Mr. X persegue os jogadores",
            "Cenários em delegacia, esgoto e laboratório da Umbrella",
            "História épica de sobrevivência e escape"
        ],
        platforms: "PlayStation, N64, GameCube, PC, Dreamcast",
        director: "Hideki Kamiya, Shinji Mikami",
        protagonists: "Leon S. Kennedy, Claire Redfield"
    },
    re3: {
        title: "Resident Evil 3: Nemesis (1999)",
        subtitle: "A Fuga Impossível",
        description: "Jill Valentine tenta escapar de Raccoon City enquanto é perseguida pelo Nemesis, uma arma biológica programada para eliminar todos os membros da S.T.A.R.S. O jogo se passa antes, durante e depois dos eventos de RE2.",
        features: [
            "O Nemesis pode aparecer em qualquer momento, criando tensão constante",
            "Sistema de escolhas rápidas que afetam a história",
            "Exploração de mais áreas de Raccoon City",
            "Introdução do modo Mercenários",
            "Armas poderosas incluindo o Canhão Ferroviário"
        ],
        platforms: "PlayStation, Dreamcast, GameCube, PC",
        director: "Kazuhiro Aoyama",
        protagonists: "Jill Valentine"
    },
    re4: {
        title: "Resident Evil 4 (2005)",
        subtitle: "Uma Revolução no Survival Horror",
        description: "Leon S. Kennedy é enviado para uma vila rural na Europa para resgatar Ashley Graham, a filha do presidente dos EUA. Ele descobre uma população infectada por parasitas Las Plagas, muito mais perigosos que zumbis.",
        features: [
            "Revolucionária câmera sobre o ombro (over-the-shoulder)",
            "Sistema de compra/venda e upgrade de armas",
            "Inimigos inteligentes que podem usar armas e estratégia",
            "Chefes memoráveis como El Gigante e Verdugo",
            "Considerado um dos melhores jogos de todos os tempos"
        ],
        platforms: "GameCube, PS2, Wii, PC, Xbox 360, PS3, PS4, Xbox One, Switch",
        director: "Shinji Mikami",
        protagonists: "Leon S. Kennedy, Ashley Graham"
    },
    re5: {
        title: "Resident Evil 5 (2009)",
        subtitle: "Ação Cooperativa na África",
        description: "Chris Redfield e Sheva Alomar, agentes da BSAA, investigam bioterrorismo na fictícia Kijuju, África. Eles enfrentam Majini (infectados por Plagas) e descobrem uma conspiração envolvendo Albert Wesker.",
        features: [
            "Primeiro RE com co-op online e local completo",
            "Sistema de inventário em tempo real",
            "Vastos cenários ao ar livre sob sol escaldante",
            "Confronto épico final com Albert Wesker",
            "Modo Mercenários expandido"
        ],
        platforms: "Xbox 360, PS3, PC, PS4, Xbox One, Switch",
        director: "Yasuhiro Anpo, Kenichi Ueda",
        protagonists: "Chris Redfield, Sheva Alomar"
    },
    re6: {
        title: "Resident Evil 6 (2012)",
        subtitle: "Múltiplas Campanhas Globais",
        description: "Uma conspiração bioterrorista global com múltiplas campanhas entrelaçadas. Leon em Tall Oaks, Chris na China, Jake Muller fugindo de perseguidores, e Ada Wong investigando nos bastidores.",
        features: [
            "4 campanhas completas interconectadas",
            "Gameplay mais focado em ação",
            "Sistema de movimento e combate corpo-a-corpo expandido",
            "Variedade de inimigos e mutações do C-Virus",
            "Modo Agent Hunt único"
        ],
        platforms: "Xbox 360, PS3, PC, PS4, Xbox One, Switch",
        director: "Eiichiro Sasaki, Yoshiaki Hirabayashi",
        protagonists: "Leon Kennedy, Chris Redfield, Jake Muller, Ada Wong"
    },
    re7: {
        title: "Resident Evil 7: Biohazard (2017)",
        subtitle: "O Renascimento do Horror",
        description: "Ethan Winters procura sua esposa Mia, desaparecida há 3 anos, em uma fazenda abandonada em Louisiana. Ele é capturado pela família Baker, infectados por um novo bioagente, e precisa sobreviver aos horrores da propriedade.",
        features: [
            "Perspectiva em primeira pessoa revolucionária",
            "Suporte completo para PlayStation VR",
            "Retorno ao survival horror focado em terror psicológico",
            "A família Baker como antagonistas memoráveis",
            "Atmosfera claustrofóbica e opressiva"
        ],
        platforms: "PS4, Xbox One, PC, PS5, Xbox Series, Switch",
        director: "Koshi Nakanishi",
        protagonists: "Ethan Winters"
    },
    re8: {
        title: "Resident Evil Village (2021)",
        subtitle: "Horror Gótico na Europa",
        description: "Anos após os eventos de RE7, Ethan Winters vive pacificamente com sua esposa Mia e filha Rose. Após um ataque brutal, Ethan é levado a uma misteriosa vila na Europa Oriental, governada por Lady Dimitrescu e outros lordes sob o comando de Mother Miranda.",
        features: [
            "Expansão da jogabilidade em primeira pessoa de RE7",
            "Cenários góticos inspirados em Resident Evil 4",
            "Lady Dimitrescu e suas filhas como antagonistas icônicas",
            "Sistema de crafting e mercador The Duke",
            "Múltiplos lordes com áreas temáticas únicas",
            "Modo Mercenários reimaginado"
        ],
        platforms: "PS4, PS5, Xbox One, Xbox Series, PC, macOS",
        director: "Morimasa Sato",
        protagonists: "Ethan Winters"
    },
    re1remake: {
        title: "Resident Evil (Remake 2002)",
        subtitle: "A Mansão Spencer Reimaginada",
        description: "Remake completo do original com gráficos revolucionários para a época. Adiciona novos ambientes, inimigos (especialmente os Crimson Heads), puzzles expandidos e a história de Lisa Trevor.",
        features: [
            "Gráficos pré-renderizados de tirar o fôlego",
            "Crimson Heads: zumbis que retornam mais fortes",
            "Sistema de defesa com adagas de combate",
            "História expandida de Lisa Trevor",
            "Considerado um dos melhores remakes já feitos"
        ],
        platforms: "GameCube, Wii, PC, PS3, PS4, Xbox 360, Xbox One, Switch",
        director: "Shinji Mikami",
        protagonists: "Chris Redfield, Jill Valentine"
    },
    re2remake: {
        title: "Resident Evil 2 (Remake 2019)",
        subtitle: "Raccoon City Reimaginada",
        description: "Remake moderno que recria completamente RE2 com gráficos de última geração, nova câmera sobre o ombro, e gameplay modernizado. Mantém a essência do original enquanto reimagina toda a experiência.",
        features: [
            "Engine RE Engine com gráficos fotorrealistas",
            "Mr. X persegue dinamicamente pelo cenário",
            "Puzzles reimaginados e novos",
            "Áudio 3D imersivo",
            "Premiado como Jogo do Ano por múltiplas publicações"
        ],
        platforms: "PS4, Xbox One, PC, PS5, Xbox Series",
        director: "Kazunori Kadoi, Yasuhiro Anpo",
        protagonists: "Leon S. Kennedy, Claire Redfield"
    },
    re3remake: {
        title: "Resident Evil 3 (Remake 2020)",
        subtitle: "Nemesis Retorna com Vingança",
        description: "Remake de RE3 com foco em ação mais intensa. Reimagina a fuga de Jill de Raccoon City com Nemesis mais ameaçador do que nunca, capaz de usar armas e perseguir implacavelmente.",
        features: [
            "Nemesis com IA melhorada e mais agressivo",
            "Raccoon City detalhadamente recriada",
            "Ritmo mais acelerado que o original",
            "Inclui Resident Evil Resistance (modo multiplayer)",
            "Carlos Oliveira como personagem jogável expandido"
        ],
        platforms: "PS4, Xbox One, PC, PS5, Xbox Series",
        director: "Kiyohiko Sakata, Peter Fabiano",
        protagonists: "Jill Valentine, Carlos Oliveira"
    },
    re4remake: {
        title: "Resident Evil 4 (Remake 2023)",
        subtitle: "O Clássico Modernizado",
        description: "Reimaginação fiel porém expandida do clássico de 2005. Moderniza o gameplay, aprofunda a história, e adiciona novos elementos enquanto mantém o que tornou o original tão especial.",
        features: [
            "Gráficos de nova geração no RE Engine",
            "Sistema de combate de faca expandido e parry",
            "Ashley melhorada com IA inteligente",
            "História expandida de Luis e Ada",
            "Modos VR para PlayStation VR2",
            "Modo Mercenários com novos personagens"
        ],
        platforms: "PS4, PS5, Xbox Series, PC, macOS, iOS",
        director: "Yasuhiro Anpo, Kazunori Kadoi",
        protagonists: "Leon S. Kennedy, Ashley Graham"
    }
};

// ============================================
// NAVIGATION
// ============================================
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });
}

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = menuToggle.querySelector('i');
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
    });
});

// Change navbar style on scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 2px 20px rgba(220, 0, 0, 0.5)';
    } else {
        navbar.style.boxShadow = '0 2px 30px rgba(220, 0, 0, 0.8)';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// SMOOTH SCROLLING
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.game-card, .character-card, .feature-card, .timeline-item, .umbrella-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ============================================
// GAME MODAL
// ============================================
const modal = document.getElementById('gameModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close-modal');

function openGameModal(gameId) {
    const game = gamesData[gameId];
    
    if (!game) {
        console.error('Game not found:', gameId);
        return;
    }
    
    modalBody.innerHTML = `
        <div class="modal-game-content">
            <h2 style="color: var(--primary-red); margin-bottom: 0.5rem; font-size: 2rem;">
                <i class="fas fa-gamepad"></i> ${game.title}
            </h2>
            <p style="color: var(--neon-green); font-size: 1.2rem; margin-bottom: 1.5rem;">
                ${game.subtitle}
            </p>
            
            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--neon-green); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                    <i class="fas fa-book"></i> Sinopse
                </h3>
                <p style="line-height: 1.8; font-size: 1.05rem;">${game.description}</p>
            </div>
            
            <div style="margin-bottom: 2rem;">
                <h3 style="color: var(--neon-green); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.5rem;">
                    <i class="fas fa-star"></i> Principais Características
                </h3>
                <ul style="list-style: none; padding: 0;">
                    ${game.features.map(feature => `
                        <li style="padding: 0.75rem; margin-bottom: 0.5rem; background: var(--medium-gray); border-left: 3px solid var(--primary-red); border-radius: 5px;">
                            <i class="fas fa-chevron-right" style="color: var(--primary-red); margin-right: 0.5rem;"></i>
                            ${feature}
                        </li>
                    `).join('')}
                </ul>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-top: 2rem;">
                <div style="background: var(--medium-gray); padding: 1rem; border-radius: 5px; border: 2px solid var(--light-gray);">
                    <h4 style="color: var(--primary-red); margin-bottom: 0.5rem;">
                        <i class="fas fa-film"></i> Diretor
                    </h4>
                    <p>${game.director}</p>
                </div>
                <div style="background: var(--medium-gray); padding: 1rem; border-radius: 5px; border: 2px solid var(--light-gray);">
                    <h4 style="color: var(--primary-red); margin-bottom: 0.5rem;">
                        <i class="fas fa-user"></i> Protagonistas
                    </h4>
                    <p>${game.protagonists}</p>
                </div>
                <div style="background: var(--medium-gray); padding: 1rem; border-radius: 5px; border: 2px solid var(--light-gray);">
                    <h4 style="color: var(--primary-red); margin-bottom: 0.5rem;">
                        <i class="fas fa-desktop"></i> Plataformas
                    </h4>
                    <p style="font-size: 0.9rem;">${game.platforms}</p>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Animate modal entrance
    setTimeout(() => {
        modalBody.style.opacity = '1';
        modalBody.style.transform = 'scale(1)';
    }, 10);
}

// Close modal when clicking X
if (closeModal) {
    closeModal.addEventListener('click', () => {
        closeModalFunction();
    });
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModalFunction();
    }
});

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        closeModalFunction();
    }
});

function closeModalFunction() {
    modalBody.style.opacity = '0';
    modalBody.style.transform = 'scale(0.9)';
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }, 300);
}

// Modal body animation setup
if (modalBody) {
    modalBody.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    modalBody.style.opacity = '0';
    modalBody.style.transform = 'scale(0.9)';
}

// ============================================
// STATISTICS COUNTER ANIMATION
// ============================================
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + (element.dataset.suffix || '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Animate stats when hero section is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stats = document.querySelectorAll('.stat-number');
            stats.forEach(stat => {
                const text = stat.textContent;
                const match = text.match(/(\d+)([M\+]*)/);
                if (match) {
                    const number = parseInt(match[1]);
                    stat.dataset.suffix = match[2];
                    animateValue(stat, 0, number, 2000);
                }
            });
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}

// ============================================
// PARALLAX EFFECT
// ============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// ============================================
// LOADING ANIMATION
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// EASTER EGGS
// ============================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    // Create zombie effect
    const body = document.body;
    body.style.filter = 'hue-rotate(120deg) saturate(2)';
    
    // Show message
    const message = document.createElement('div');
    message.textContent = '🧟 OUTBREAK ACTIVATED! 🧟';
    message.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--primary-red);
        color: var(--white);
        padding: 2rem 4rem;
        font-size: 2rem;
        font-weight: bold;
        border: 4px solid var(--neon-green);
        border-radius: 10px;
        z-index: 9999;
        text-shadow: 0 0 10px var(--neon-green);
        box-shadow: 0 0 40px var(--primary-red);
        animation: pulse 0.5s ease-in-out infinite;
    `;
    body.appendChild(message);
    
    // Reset after 3 seconds
    setTimeout(() => {
        body.style.filter = 'none';
        message.remove();
    }, 3000);
}

// ============================================
// RANDOM GLITCH EFFECT
// ============================================
setInterval(() => {
    const glitchElements = document.querySelectorAll('.glitch');
    glitchElements.forEach(el => {
        if (Math.random() > 0.95) {
            el.style.animation = 'none';
            setTimeout(() => {
                el.style.animation = 'glitch 5s infinite';
            }, 100);
        }
    });
}, 3000);

// ============================================
// CONSOLE EASTER EGG
// ============================================
console.log('%c🧟 RESIDENT EVIL 🧟', 'color: #dc0000; font-size: 40px; font-weight: bold; text-shadow: 0 0 10px #dc0000;');
console.log('%cVocê descobriu o console secreto!', 'color: #00ff41; font-size: 16px;');
console.log('%cDigite "outbreak()" para ativar um easter egg!', 'color: #00ff41; font-size: 14px;');

window.outbreak = function() {
    activateEasterEgg();
    console.log('%c💀 OUTBREAK ATIVADO! 💀', 'color: #ff0000; font-size: 20px; font-weight: bold;');
};

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Lazy load images when implemented
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// DEBUG INFO (remove in production)
// ============================================
console.log('🎮 Resident Evil Website Loaded Successfully');
console.log('📊 Total Games in Database:', Object.keys(gamesData).length);
console.log('🌐 Interactive Features: Active');
console.log('🎨 Theme: Dark Horror');

// Log viewport info
console.log('📱 Viewport:', window.innerWidth + 'x' + window.innerHeight);a