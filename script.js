 tailwind.config = {
        darkMode: 'class',
        theme: {
            extend: {
                fontFamily: {
                    sans: ['Outfit', 'sans-serif'],
                },
                colors: {
                    tech: { 50: '#f0f9ff', 100: '#e0f2fe', 500: '#0ea5e9', 600: '#0284c7', 900: '#0c4a6e' },
                    dark: { bg: '#0f172a', card: 'rgba(30, 41, 59, 0.7)' }
                },
                animation: { 'float': 'float 6s ease-in-out infinite' },
                keyframes: {
                    float: {
                        '0%, 100%': { transform: 'translateY(0)' },
                        '50%': { transform: 'translateY(-20px)' },
                    }
                }
            }
        }
    };
    window.addEventListener('load', () => {
        const scene = new THREE.Scene();
        const darkColor = { r: 0.0, g: 0.5, b: 1.0 }; 
        const lightColor = { r: 0.1, g: 0.3, b: 0.6 }; 

        const fogDark = new THREE.FogExp2(0x050505, 0.002);
        const fogLight = new THREE.FogExp2(0xf0f9ff, 0.002);
        scene.fog = fogDark; 

        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        const container = document.getElementById('canvas-container');
        if(container) container.appendChild(renderer.domElement);

        const geometry = new THREE.BufferGeometry();
        const particlesCount = 2000; 
        const posArray = new Float32Array(particlesCount * 3);
        const colorsArray = new Float32Array(particlesCount * 3);

        for(let i = 0; i < particlesCount * 3; i+=3) {
            posArray[i] = (Math.random() - 0.5) * 20;   
            posArray[i+1] = (Math.random() - 0.5) * 20; 
            posArray[i+2] = (Math.random() - 0.5) * 20; 
            colorsArray[i] = darkColor.r;     
            colorsArray[i+1] = darkColor.g + Math.random() * 0.5; 
            colorsArray[i+2] = darkColor.b;   
        }
        geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colorsArray, 3));
        const material = new THREE.PointsMaterial({
            size: 0.03, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending 
        });
        const particlesMesh = new THREE.Points(geometry, material);
        scene.add(particlesMesh);

        const geoGeometry = new THREE.IcosahedronGeometry(4, 1);
        const geoMaterial = new THREE.MeshBasicMaterial({ color: 0x0ea5e9, wireframe: true, transparent: true, opacity: 0.05 });
        const geoMesh = new THREE.Mesh(geoGeometry, geoMaterial);
        scene.add(geoMesh);
        camera.position.z = 5;
        window.updateTheme = function(isDark) {
            if (isDark) {
                scene.fog = fogDark;
                geoMaterial.color.setHex(0x0ea5e9);
                geoMaterial.opacity = 0.05;
                material.blending = THREE.AdditiveBlending; 
                for(let i = 0; i < particlesCount * 3; i+=3) {
                    colorsArray[i] = darkColor.r;
                    colorsArray[i+1] = darkColor.g + Math.random() * 0.5;
                    colorsArray[i+2] = darkColor.b;
                }
            } else {
                scene.fog = fogLight;
                geoMaterial.color.setHex(0x0284c7); 
                geoMaterial.opacity = 0.1; 
                material.blending = THREE.NormalBlending; 
                for(let i = 0; i < particlesCount * 3; i+=3) {
                    colorsArray[i] = 0.2; 
                    colorsArray[i+1] = 0.3 + Math.random() * 0.2; 
                    colorsArray[i+2] = 0.5;
                }
            }
            particlesMesh.geometry.attributes.color.needsUpdate = true;
        }
        let mouseX = 0, mouseY = 0;
        let targetX = 0, targetY = 0;
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;
        document.addEventListener('mousemove', (event) => {
            mouseX = (event.clientX - windowHalfX);
            mouseY = (event.clientY - windowHalfY);
        });
        let scrollY = 0;
        window.addEventListener('scroll', () => { scrollY = window.scrollY; });
        const clock = new THREE.Clock();
        function animate() {
            requestAnimationFrame(animate);
            const elapsedTime = clock.getElapsedTime();
            targetX = mouseX * 0.001;
            targetY = mouseY * 0.001;
            particlesMesh.rotation.y += 0.05 * (targetX - particlesMesh.rotation.y);
            particlesMesh.rotation.x += 0.05 * (targetY - particlesMesh.rotation.x);
            particlesMesh.rotation.z = elapsedTime * 0.05;
            geoMesh.rotation.x += 0.001;
            geoMesh.rotation.y += 0.002;
            const scale = 1 + Math.sin(elapsedTime) * 0.1;
            geoMesh.scale.set(scale, scale, scale);
            camera.position.y = -scrollY * 0.002;
            renderer.render(scene, camera);
        }
        animate();
        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
        const isDark = document.documentElement.classList.contains('dark');
        updateTheme(isDark);
    });
    const translations = {
        tr: {
            "nav.home": "Ana Sayfa", "nav.about": "Hakkımda", "nav.skills": "Yetenekler", "nav.contact": "İletişim",
            "hero.badge": "Yazılım Geliştirici & Teknoloji Mimarı", "hero.greeting": "Merhaba, Ben",
            "hero.desc": "Dijital dünyada fikirleri kodlara, kodları ise yaşayan deneyimlere dönüştürüyorum. Modern web teknolojileri ve yapay zeka entegrasyonları üzerine uzmanım.",
            "hero.btn.skills": "Yeteneklerimi Gör", "hero.btn.contact": "Bana Ulaş",
            "about.title": "Hakkımda",
            "about.p1": "Teknolojiye olan tutkum, basit bir \"Merhaba Dünya\" komutuyla başladı ve şimdi karmaşık sistem mimarileri tasarlamaya kadar uzandı.",
            "about.p2": "Sürekli öğrenen bir yapıya sahibim. Yeni framework'ler, bulut teknolojileri ve AI araçları benim oyun alanım.",
            "about.card1.title": "Web Geliştirme", "about.card1.desc": "Full Stack Çözümler",
            "about.card2.title": "Mobil Uyumluluk", "about.card2.desc": "Her Cihazda Kusursuz",
            "about.card3.title": "Yapay Zeka", "about.card3.desc": "Akıllı Entegrasyonlar",
            "about.card4.title": "Performans", "about.card4.desc": "Hızlı ve Güvenli",
            "skills.title": "Teknik Yetkinlikler", "skills.subtitle": "Kullandığım araçlar ve teknolojiler",
            "contact.badge": "İletişime Geç", "contact.title": "Dijital Vizyonunuzu <br>Gerçeğe Dönüştürelim",
            "contact.desc": "Yeni bir proje fikriniz mi var? İletişime geçin.",
            "contact.social": "Sosyal Medya", "contact.email.label": "E-Posta Adresi", "contact.location.label": "Konum", "contact.btn.send": "Hemen Mesaj Gönder",
            "footer.text": "Gebze, Kocaeli merkezli freelance yazılım çözümleri.", "footer.rights": "&copy; 2024 Zekai Bayram. Tüm hakları saklıdır.",
            "chat.status": "Çevrimiçi", "chat.placeholder": "Bir mesaj yaz...", "chat.welcome": "Merhaba! Ben Zekai'nin asistanıyım. Nasıl yardımcı olabilirim?",
            "chat.quick.contact": "📧 İletişim", "chat.quick.stack": "💻 Stack", "chat.quick.projects": "🚀 Projeler",
            "chat.fallback": "Anlayamadım, ama mail atabilirsiniz."
        },
        en: {
            "nav.home": "Home", "nav.about": "About", "nav.skills": "Skills", "nav.contact": "Contact",
            "hero.badge": "Software Developer & Tech Architect", "hero.greeting": "Hello, I am",
            "hero.desc": "I transform ideas into code and code into living experiences in the digital world.",
            "hero.btn.skills": "See My Skills", "hero.btn.contact": "Contact Me",
            "about.title": "About Me",
            "about.p1": "My passion for technology started with a simple \"Hello World\" and has now extended to designing complex systems.",
            "about.p2": "I am a lifelong learner. New frameworks, cloud technologies, and AI tools are my playground.",
            "about.card1.title": "Web Development", "about.card1.desc": "Full Stack Solutions",
            "about.card2.title": "Mobile Responsive", "about.card2.desc": "Flawless on Every Device",
            "about.card3.title": "Artificial Intelligence", "about.card3.desc": "Smart Integrations",
            "about.card4.title": "Performance", "about.card4.desc": "Fast and Secure",
            "skills.title": "Technical Skills", "skills.subtitle": "Tools and technologies I use",
            "contact.badge": "Get in Touch", "contact.title": "Let's Turn Your Digital <br>Vision into Reality",
            "contact.desc": "Have a new project idea? Contact me.",
            "contact.social": "Social Media", "contact.email.label": "Email Address", "contact.location.label": "Location", "contact.btn.send": "Send Message Now",
            "footer.text": "Freelance software solutions based in Gebze, Kocaeli.", "footer.rights": "&copy; 2024 Zekai Bayram. All rights reserved.",
            "chat.status": "Online", "chat.placeholder": "Type a message...", "chat.welcome": "Hello! I am Zekai's assistant. How can I help?",
            "chat.quick.contact": "📧 Contact", "chat.quick.stack": "💻 Stack", "chat.quick.projects": "🚀 Projects",
            "chat.fallback": "I didn't catch that, but you can email me."
        }
    };
    let currentLang = localStorage.lang || 'tr';
    function setLanguage(lang) {
        currentLang = lang;
        localStorage.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if(translations[lang][key]) el.innerHTML = translations[lang][key];
        });
        const chatInput = document.getElementById('chat-input');
        if(chatInput) chatInput.placeholder = translations[lang]["chat.placeholder"];
        
        const btnText = lang === 'tr' ? 'EN' : 'TR';
        const desktopBtn = document.getElementById('lang-toggle');
        const mobileBtn = document.getElementById('lang-toggle-mobile');
        if(desktopBtn) desktopBtn.innerText = btnText;
        if(mobileBtn) mobileBtn.innerText = btnText;
        resetChat();
    }
    document.addEventListener('DOMContentLoaded', () => {
        // Tema Kontrolü
        const html = document.documentElement;
        if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
        const themeBtns = [document.getElementById('theme-toggle'), document.getElementById('theme-toggle-mobile')];
        themeBtns.forEach(btn => {
            if(btn) {
                btn.addEventListener('click', () => {
                    html.classList.toggle('dark');
                    const isDark = html.classList.contains('dark');
                    localStorage.theme = isDark ? 'dark' : 'light';
                    if(window.updateTheme) window.updateTheme(isDark);
                });
            }
        });
        const langBtns = [document.getElementById('lang-toggle'), document.getElementById('lang-toggle-mobile')];
        langBtns.forEach(btn => {
            if(btn) {
                btn.addEventListener('click', () => {
                    const newLang = currentLang === 'tr' ? 'en' : 'tr';
                    setLanguage(newLang);
                });
            }
        });
        setLanguage(currentLang);
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                mobileMenu.classList.toggle('hidden');
            });
            document.addEventListener('click', (e) => {
                if (!mobileMenu.classList.contains('hidden')) {
                    if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                        mobileMenu.classList.add('hidden');
                    }
                }
            });
            mobileMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                });
            });
        }
    });
    const chatWindow = document.getElementById('chat-window');
    const chatMessages = document.getElementById('chat-messages');
    const chatInput = document.getElementById('chat-input');
    let isChatOpen = false;
    const botKnowledge = {
        greetings: { keywords: ['merhaba', 'hello'], answers: { tr: ["Merhaba!"], en: ["Hello!"] } },
        // Diğer cevaplar buraya eklenebilir (yukarıdaki örnekten)
    };
    function resetChat() {
        if (!chatMessages) return;
        chatMessages.innerHTML = '';
        const welcomeHtml = `
            <div class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs flex-shrink-0 shadow-lg border border-white/20">AI</div>
                <div class="bg-white dark:bg-slate-800 p-3.5 rounded-2xl rounded-tl-none text-sm text-slate-700 dark:text-slate-200 shadow-md border border-slate-200 dark:border-slate-700 leading-relaxed">
                    ${translations[currentLang]["chat.welcome"]}
                </div>
            </div>`;
        chatMessages.innerHTML = welcomeHtml;
    }
    function toggleChat() {
        isChatOpen = !isChatOpen;
        if (chatWindow) {
            if (isChatOpen) {
                chatWindow.classList.remove('hidden');
                chatWindow.style.display = 'flex';
                setTimeout(() => {
                    chatWindow.classList.remove('opacity-0', 'scale-95');
                    chatWindow.classList.add('opacity-100', 'scale-100');
                }, 10);
            } else {
                chatWindow.classList.add('opacity-0', 'scale-95');
                setTimeout(() => {
                    chatWindow.classList.add('hidden');
                    chatWindow.style.display = 'none';
                }, 300);
            }
        }
    }
    function sendMessage() {
        const text = document.getElementById('chat-input').value;
        if(text) {
            document.getElementById('chat-input').value = '';
        }
    }