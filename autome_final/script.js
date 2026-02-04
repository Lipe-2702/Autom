// Inicializar AOS (Animate on Scroll)
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });
    
    // Inicializar ícones do Lucide
    lucide.createIcons();
    
    // Lógica do FAQ Accordion
    const faqButtons = document.querySelectorAll('.faq-btn');
    
    faqButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const content = btn.nextElementSibling;
            const isActive = btn.classList.contains('active');
            
            // Fechar todos os outros
            document.querySelectorAll('.faq-content').forEach(item => item.classList.add('hidden'));
            document.querySelectorAll('.faq-btn').forEach(item => item.classList.remove('active'));
            
            if (!isActive) {
                content.classList.remove('hidden');
                btn.classList.add('active');
            }
        });
    });

    // Menu Mobile Toggle
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.createElement('div');
    mobileMenu.id = 'mobileMenu';
    mobileMenu.className = 'fixed inset-0 bg-black/95 z-[60] flex flex-col items-center justify-center gap-8 text-white transition-all duration-500 opacity-0 pointer-events-none';
    mobileMenu.innerHTML = `
        <button id="closeMenu" class="absolute top-6 right-6 text-white"><i data-lucide="x" class="w-10 h-10"></i></button>
        <a href="#inicio" class="text-2xl font-bold hover:text-autome-yellow transition-colors">Início</a>
        <a href="#quem-somos" class="text-2xl font-bold hover:text-autome-yellow transition-colors">Quem Somos</a>
        <a href="#servicos" class="text-2xl font-bold hover:text-autome-yellow transition-colors">Serviços</a>
        <a href="#por-que" class="text-2xl font-bold hover:text-autome-yellow transition-colors">Por Que Automé</a>
        <a href="#contato" class="text-2xl font-bold hover:text-autome-yellow transition-colors">Contato</a>
        <button class="btn-secondary mt-4 px-8 py-3 rounded-full font-bold" onclick="openWhatsApp()">COTAÇÃO GRÁTIS</button>
    `;
    document.body.appendChild(mobileMenu);
    
    // Recriar ícones para o menu mobile
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
            document.body.style.overflow = 'hidden'; // Prevenir scroll com menu aberto
        });
    }

    const closeBtn = document.getElementById('closeMenu');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            mobileMenu.classList.add('opacity-0', 'pointer-events-none');
            document.body.style.overflow = 'auto';
        });
    }

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('opacity-0', 'pointer-events-none');
        });
    });
});

// LÓGICA DE PRELOADER PREMIUM
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    const progressBar = document.getElementById('progress-bar');
    const loadingText = document.querySelector('.loading-text');
    
    if (preloader && progressBar) {
        let width = 0;
        const interval = setInterval(() => {
            if (width >= 100) {
                clearInterval(interval);
                
                // Pequeno delay após completar 100% para suavidade
                setTimeout(() => {
                    if (loadingText) loadingText.textContent = 'Pronto';
                    preloader.style.opacity = '0';
                    preloader.style.visibility = 'hidden';
                    
                    setTimeout(() => {
                        preloader.style.display = 'none';
                        document.body.style.overflow = 'auto';
                        // Inicializar AOS após o preloader sumir para melhor performance
                        if (typeof AOS !== 'undefined') {
                            AOS.refresh();
                        }
                    }, 800);
                }, 500);
            } else {
                // Incremento progressivo simulando carregamento real
                width += Math.random() * 15;
                if (width > 100) width = 100;
                progressBar.style.width = width + '%';
            }
        }, 150);
    }
});

// Monitorar scroll para mostrar botão "Voltar ao Topo" e Header Sticky
const scrollTopBtn = document.getElementById("scrollTop");
const header = document.querySelector('header');

window.onscroll = function() {
    if (scrollTopBtn) {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollTopBtn.classList.remove("hidden");
            scrollTopBtn.classList.add("flex");
        } else {
            scrollTopBtn.classList.add("hidden");
            scrollTopBtn.classList.remove("flex");
        }
    }
    
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('shadow-md');
            header.classList.add('bg-white/95');
            // Manter altura consistente
            header.classList.remove('py-4');
            header.classList.add('py-3');
        } else {
            header.classList.remove('shadow-md');
            header.classList.add('bg-white/90');
            header.classList.remove('py-3');
            header.classList.add('py-4');
        }
    }
};

// Função para voltar ao topo
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Função para abrir WhatsApp
function openWhatsApp() {
    const numero = "5581992923710";
    const mensagem = encodeURIComponent("Olá Automé! Gostaria de uma cotação profissional para meu veículo.");
    window.open(`https://wa.me/${numero}?text=${mensagem}`, "_blank");
}

// Função para enviar formulário de contato
function submitContactForm() {
    const name = document.getElementById('formName').value;
    const phone = document.getElementById('formPhone').value;
    const vehicle = document.getElementById('formVehicle').value;
    const email = document.getElementById('formEmail').value;
    
    if (!name || !phone || !vehicle) {
        alert('Por favor, preencha todos os campos obrigatórios!');
        return;
    }
    
    // Enviar via e-mail usando FormSubmit.co (serviço gratuito)
    const formData = new FormData();
    formData.append('name', name);
    formData.append('phone', phone);
    formData.append('vehicle', vehicle);
    formData.append('email', email || 'Não informado');
    formData.append('_captcha', 'false');
    
    fetch('https://formsubmit.co/felipevinicius063@gmail.com', {
        method: 'POST',
        body: formData
    }).then(response => {
        console.log('E-mail enviado com sucesso!');
    }).catch(error => {
        console.log('Erro ao enviar e-mail:', error);
    });
    
    // Enviar via WhatsApp
    const numero = "5581992923710";
    const mensagemWhatsApp = encodeURIComponent(
        `Olá Automé!\n\nNome: ${name}\nTelefone: ${phone}\nVeículo: ${vehicle}\nE-mail: ${email || 'Não informado'}\n\nGostaria de uma cotação profissional.`
    );
    
    window.open(`https://wa.me/${numero}?text=${mensagemWhatsApp}`, "_blank");
    
    document.getElementById('contactForm').reset();
    alert('Sua mensagem foi enviada com sucesso!');
}

// Lógica de Aviso de Cookies
document.addEventListener('DOMContentLoaded', () => {
    const cookieNotice = document.getElementById('cookieNotice');
    const cookiesAccepted = localStorage.getItem('cookiesAccepted');

    if (cookieNotice && !cookiesAccepted) {
        setTimeout(() => {
            cookieNotice.classList.remove('translate-y-full');
        }, 1000);
    }
});

function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
    closeCookieNotice();
}

function closeCookieNotice() {
    const cookieNotice = document.getElementById('cookieNotice');
    if (cookieNotice) {
        cookieNotice.classList.add('translate-y-full');
    }
}
