/* --------------------------------------------------------------------------
   Nancy Bhadiyadra - Freelance Portfolio Javascript
   Features: Dynamic Project Simulator, Form Validation, Scroll Observations
   -------------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Project Database ---
    const projects = {
        voy: {
            title: "Voy! Salir, Ligar y Amigos",
            tags: ["React Native", "Socket.IO", "Stream Chat", "GraphQL", "TypeScript"],
            description: "Multilingual social nightlife application built to connect friends and discover clubs. Implemented real-time crowd status indicators, interactive maps, chat features, and a secure flirting module. Scaled to serve 50K+ active users while optimizing Socket.IO to reduce UI lag by 35%.",
            metrics: {
                val1: "50K+", lbl1: "Active Users",
                val2: "35%", lbl2: "UI Lag Reduced"
            },
            link: "https://play.google.com/store/apps/details?id=com.jit.voy",
            slides: [
                { type: 'image', src: 'assets/images/voy_1.png' },
                { type: 'image', src: 'assets/images/voy_2.png' },
                { type: 'image', src: 'assets/images/voy_3.png' },
                { type: 'image', src: 'assets/images/voy_4.png' },
                { type: 'image', src: 'assets/images/voy_5.png' },
                { type: 'image', src: 'assets/images/voy_6.png' }
            ]
        },
        savage: {
            title: "Savage Beauty E-Commerce",
            tags: ["React Native", "GraphQL", "WebView", "Camera API", "Branch.io", "TypeScript"],
            description: "Africa's premier beauty and wellness e-commerce platform featuring integrated short-form product video feeds, in-app camera uploads, and comprehensive checkout flows. Handled Branch.io deep linking for campaign mapping and reduced API over-fetching by 40% with optimized GraphQL resolvers.",
            metrics: {
                val1: "40%", lbl1: "API Over-Fetch Cut",
                val2: "99.9%", lbl2: "Crash-Free Rate"
            },
            link: "https://play.google.com/store/apps/details?id=com.savagebeauty.savagebeauty",
            slides: [
                { type: 'image', src: 'assets/images/savage_1.png' },
                { type: 'image', src: 'assets/images/savage_2.png' },
                { type: 'image', src: 'assets/images/savage_3.png' }
            ]
        },
        trackyy: {
            title: "TrackyyIO UPSC IAS Planner",
            tags: ["React Native", "Firebase", "Notifee", "Redux", "Push Notifications"],
            description: "A comprehensive self-study planner app for UPSC IAS exam preparation. Created smart scheduling calendars, streak analytics, and local push notifications using Notifee & FCM. Reached 50K+ downloads on the Google Play Store with top user retention scores.",
            metrics: {
                val1: "50K+", lbl1: "Play Store Downloads",
                val2: "4.7★", lbl2: "User Rating"
            },
            link: "https://play.google.com/store/apps/details?id=com.trackyy",
            slides: [
                { type: 'image', src: 'assets/images/trackyy_1.png' },
                { type: 'image', src: 'assets/images/trackyy_2.png' },
                { type: 'image', src: 'assets/images/trackyy_3.png' }
            ]
        },
        football: {
            title: "Football Family",
            tags: ["React Native", "Expo", "Firebase Auth", "REST APIs", "AsyncStorage"],
            description: "Cross-platform mobile application designed for football players, fans, and local clubs. Implemented features for club lookups, match history cards, achievement badges, and real-time chat. Developed entirely on a shared Expo codebase to streamline deployment timelines.",
            metrics: {
                val1: "iOS & Android", lbl1: "Platforms Deploy",
                val2: "Single", lbl2: "Shared Codebase"
            },
            link: null,
            slides: [
                {
                    type: 'html',
                    html: `
                    <div class="sim-dashboard" style="background: #060a12; padding: 14px; display: flex; flex-direction: column; gap: 8px; height: 100%;">
                        <div class="sim-dash-header" style="border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom: 6px; margin-bottom: 4px;">
                            <span class="sim-dash-title" style="color: #22c55e; font-weight: bold;">Match Center</span>
                            <span class="badge-pill" style="background: rgba(34, 197, 94, 0.15); color: #22c55e; border: 1px solid rgba(34, 197, 94, 0.25);">Live</span>
                        </div>
                        
                        <!-- Realistic soccer match banner -->
                        <div style="position: relative; height: 75px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
                            <img src="assets/images/football_match.jpg" style="width: 100%; height: 100%; object-fit: cover; object-position: center 30%; filter: brightness(0.7);" />
                            <div style="position: absolute; bottom: 8px; left: 8px; font-weight: 700; font-size: 0.7rem; color: #fff; text-shadow: 0 2px 4px rgba(0,0,0,0.8); text-transform: uppercase; letter-spacing: 0.5px; background: rgba(0,0,0,0.4); padding: 2px 6px; border-radius: 4px;">Champions League</div>
                        </div>
                        
                        <!-- Live score card -->
                        <div class="sim-card" style="background: linear-gradient(135deg, rgba(34,197,94,0.1) 0%, rgba(234,179,8,0.1) 100%); border: 1px solid rgba(34,197,94,0.25); padding: 10px; border-radius: 12px; margin-top: 2px;">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin: 4px 0;">
                                <div style="text-align: center;">
                                    <div style="width: 22px; height: 22px; background: #22c55e; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.55rem; font-weight: bold; color: black; margin: 0 auto 2px;">MAD</div>
                                    <span style="font-size: 0.65rem; font-weight: 600;">Madrid</span>
                                </div>
                                <div style="font-size: 1.2rem; font-weight: 800; color: #eab308; letter-spacing: 2px;">2 - 1</div>
                                <div style="text-align: center;">
                                    <div style="width: 22px; height: 22px; background: #eab308; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.55rem; font-weight: bold; color: black; margin: 0 auto 2px;">BAR</div>
                                    <span style="font-size: 0.65rem; font-weight: 600;">Barcelona</span>
                                </div>
                            </div>
                            <!-- Possession bar -->
                            <div style="width: 100%; height: 3px; background: rgba(255,255,255,0.08); border-radius: 2px; overflow: hidden; display: flex; margin-top: 4px;">
                                <div style="width: 58%; height: 100%; background: #22c55e;"></div>
                                <div style="width: 42%; height: 100%; background: #eab308;"></div>
                            </div>
                        </div>

                        <!-- Match stats / timeline -->
                        <div class="sim-card" style="background: rgba(255,255,255,0.02); border-color: rgba(255,255,255,0.05); padding: 8px; margin-top: 2px;">
                            <div style="font-weight: 600; font-size: 0.7rem; margin-bottom: 6px; color: #f4f4f5; display: flex; justify-content: space-between; align-items: center;">
                                <span>Timeline</span>
                                <span style="font-size: 0.55rem; color: #22c55e;">78' Played</span>
                            </div>
                            <div style="display: flex; flex-direction: column; gap: 6px; font-size: 0.6rem;">
                                <div style="display: flex; gap: 6px; align-items: center;">
                                    <span style="color: #eab308; font-weight: bold;">32'</span>
                                    <span style="color: #e2e8f0;">Goal! Madrid FC (Benzema)</span>
                                </div>
                                <div style="display: flex; gap: 6px; align-items: center;">
                                    <span style="color: #22c55e; font-weight: bold;">45'</span>
                                    <span style="color: #e2e8f0;">Yellow Card (Gavi)</span>
                                </div>
                                <div style="display: flex; gap: 6px; align-items: center;">
                                    <span style="color: #eab308; font-weight: bold;">68'</span>
                                    <span style="color: #e2e8f0;">Goal! Barcelona (Lewandowski)</span>
                                </div>
                            </div>
                        </div>
                    </div>`
                },
                {
                    type: 'html',
                    html: `
                    <div class="sim-dashboard" style="background: #060a12; padding: 14px; display: flex; flex-direction: column; gap: 10px; height: 100%;">
                        <div class="sim-dash-header" style="border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom: 8px;">
                            <span class="sim-dash-title" style="color: #eab308; font-weight: bold;">Player Profile</span>
                            <span class="badge-pill" style="background: rgba(234,179,8,0.15); color: #eab308; border: 1px solid rgba(234,179,8,0.25);">Midfielder</span>
                        </div>
                        
                        <!-- Player Card profile with actual soccer photo -->
                        <div class="sim-card" style="background: linear-gradient(135deg, rgba(34,197,94,0.05) 0%, rgba(234,179,8,0.05) 100%); border: 1px solid rgba(255,255,255,0.08); text-align: center; padding: 12px 10px; border-radius: 14px;">
                            <div style="width: 48px; height: 48px; border-radius: 50%; border: 2px solid #22c55e; margin: 0 auto 6px; overflow: hidden; box-shadow: 0 4px 10px rgba(34,197,94,0.3);">
                                <img src="assets/images/football_player.jpg" style="width: 100%; height: 100%; object-fit: cover; object-position: center top;" />
                            </div>
                            <div style="font-weight: 700; font-size: 0.85rem; color: #f4f4f5;">Nancy Bhadiyadra</div>
                            <div style="font-size: 0.65rem; color: #22c55e; margin-top: 2px;">Active Member • Season 2026</div>
                        </div>

                        <!-- Stats grid -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
                            <div class="sim-card" style="background: rgba(34,197,94,0.05); border-color: rgba(34,197,94,0.15); text-align: center; padding: 10px;">
                                <div style="font-size: 1.2rem; font-weight: 800; color: #22c55e;">14</div>
                                <div style="font-size: 0.6rem; color: #cbd5e1; text-transform: uppercase;">Goals</div>
                            </div>
                            <div class="sim-card" style="background: rgba(234,179,8,0.05); border-color: rgba(234,179,8,0.15); text-align: center; padding: 10px;">
                                <div style="font-size: 1.2rem; font-weight: 800; color: #eab308;">9</div>
                                <div style="font-size: 0.6rem; color: #cbd5e1; text-transform: uppercase;">Assists</div>
                            </div>
                        </div>

                        <!-- Trophy / Badges card -->
                        <div class="sim-card" style="background: rgba(255,255,255,0.02); border-color: rgba(255,255,255,0.05); padding: 10px;">
                            <div style="font-weight: 600; font-size: 0.75rem; margin-bottom: 6px; color: #f4f4f5;">Recent Achievements</div>
                            <div style="display: flex; gap: 8px; flex-direction: column;">
                                <div style="display: flex; align-items: center; gap: 6px; font-size: 0.65rem;">
                                    <span style="color: #eab308;">🏆</span>
                                    <span style="color: #e2e8f0;">Player of the Match (4x)</span>
                                </div>
                                <div style="display: flex; align-items: center; gap: 6px; font-size: 0.65rem;">
                                    <span style="color: #22c55e;">🎖️</span>
                                    <span style="color: #e2e8f0;">Team Captain Choice</span>
                                </div>
                            </div>
                        </div>
                    </div>`
                },
                {
                    type: 'html',
                    html: `
                    <div class="sim-dashboard" style="background: #060a12; padding: 0; display: flex; flex-direction: column; height: 100%; position: relative; overflow: hidden; border-radius: 20px;">
                        <!-- Full Background Image with dark gradient overlay -->
                        <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1;">
                            <img src="assets/images/football_player.jpg" style="width: 100%; height: 100%; object-fit: cover; object-position: center top; filter: brightness(0.55);" />
                            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(to bottom, rgba(6,10,18,0.1) 0%, rgba(6,10,18,0.92) 80%);"></div>
                        </div>

                        <!-- Content on top of background -->
                        <div style="position: relative; z-index: 2; display: flex; flex-direction: column; justify-content: space-between; height: 100%; padding: 16px;">
                            <div class="sim-dash-header" style="border: none; padding-bottom: 0;">
                                <span class="sim-dash-title" style="color: #eab308; font-weight: bold; text-shadow: 0 1px 3px rgba(0,0,0,0.8);">Club News</span>
                                <span class="badge-pill" style="background: rgba(234,179,8,0.2); color: #eab308; border: 1px solid rgba(234,179,8,0.3); text-shadow: 0 1.5px 2px rgba(0,0,0,0.8);">Featured</span>
                            </div>

                            <div style="margin-top: auto; display: flex; flex-direction: column; gap: 8px;">
                                <div style="font-size: 0.6rem; color: #22c55e; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px;">MATCHDAY RECAP</div>
                                <h3 style="font-size: 0.9rem; font-weight: bold; color: #ffffff; line-height: 1.3; margin: 0; text-shadow: 0 2px 4px rgba(0,0,0,0.8);">Championship Win!</h3>
                                <p style="font-size: 0.65rem; color: #cbd5e1; line-height: 1.3; margin: 0; opacity: 0.9;">
                                    Starlight FC secures the cup with a stunning performance in the midfield. Fans celebrate the historic club victory.
                                </p>
                                
                                <div style="display: flex; gap: 8px; align-items: center; margin-top: 6px; background: linear-gradient(135deg, #22c55e 0%, #eab308 100%); padding: 8px 12px; border-radius: 10px; justify-content: center; cursor: pointer; box-shadow: 0 4px 10px rgba(34,197,94,0.3);">
                                    <span style="font-size: 0.65rem; font-weight: bold; color: black;">View Highlights</span>
                                    <span style="font-size: 0.65rem; color: black;">⚽</span>
                                </div>
                            </div>
                        </div>
                    </div>`
                }
            ]
        },
        planora: {
            title: "Planora: AI-Powered Project Management SaaS",
            device: "web",
            webUrl: "planora-6iln.vercel.app",
            deviceBadge: "SaaS Web App",
            tags: ["React 19", "TypeScript", "Node.js", "Express.js", "MongoDB", "Google Gemini AI", "Recharts", "Cloudinary", "Vercel"],
            description: "A full-stack, type-safe project management SaaS featuring real-time Kanban workflows, interactive productivity analytics (Recharts), Cloudinary asset storage, and Google Gemini AI integration for smart task generation and workload estimation. Engineered with a serverless Node/Express backend, MongoDB Atlas connection pooling, JWT security, and Nodemailer transactional alerts.",
            metrics: {
                val1: "Full-Stack", lbl1: "React 19 & Node/Express",
                val2: "Gemini AI", lbl2: "Smart Workflows & Kanban"
            },
            links: [
                {
                    label: "Live Frontend",
                    url: "https://planora-6iln.vercel.app",
                    primary: true,
                    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
                },
                {
                    label: "Live Backend API",
                    url: "https://planora-psi-jade.vercel.app",
                    primary: false,
                    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`
                }
            ],
            slides: [
                {
                    type: 'image',
                    src: 'assets/images/planora_1.png',
                    caption: 'Real-Time Kanban & Alerts',
                    fit: 'contain',
                    bg: '#080c14'
                },
                {
                    type: 'image',
                    src: 'assets/images/planora_2.png',
                    caption: 'Google Gemini AI Subtask Generator',
                    fit: 'cover',
                    position: 'center center'
                },
                {
                    type: 'image',
                    src: 'assets/images/planora_3.png',
                    caption: 'Task Insights & Subtask Breakdown',
                    fit: 'cover',
                    position: 'center center'
                },
                {
                    type: 'image',
                    src: 'assets/images/planora_4.png',
                    caption: 'Cloudinary Attachments & Comments',
                    fit: 'cover',
                    position: 'center center'
                },
                {
                    type: 'image',
                    src: 'assets/images/planora_5.png',
                    caption: 'Secure Authentication & Workspaces',
                    fit: 'cover',
                    position: 'center center'
                }
            ]
        }
    };

    // --- 2. State Variables ---
    let currentProjectKey = 'voy';
    let currentSlideIndex = 0;
    let autoPlayInterval = null;

    // DOM Elements
    const screenViewport = document.getElementById('screenViewport');
    const carouselNav = document.getElementById('carouselNav');
    const projectSelector = document.getElementById('projectSelector');
    const activeProjTitle = document.getElementById('activeProjTitle');
    const activeProjTags = document.getElementById('activeProjTags');
    const activeProjDesc = document.getElementById('activeProjDesc');
    const metric1 = document.getElementById('metric1');
    const metric1Lbl = document.getElementById('metric1Lbl');
    const metric2 = document.getElementById('metric2');
    const metric2Lbl = document.getElementById('metric2Lbl');
    const activeProjLinks = document.getElementById('activeProjLinks');
    const deviceFrame = document.getElementById('deviceFrame');
    const showcaseContainer = document.querySelector('.showcase-container');
    const browserUrlText = document.getElementById('browserUrlText');
    const browserBadge = document.getElementById('browserBadge');

    // --- 3. Simulator Rendering Logic ---
    function renderProjectScreens(projKey) {
        const project = projects[projKey];
        currentProjectKey = projKey;
        currentSlideIndex = 0;

        // Switch between Web and Mobile Simulator frame
        if (project.device === 'web') {
            if (deviceFrame) deviceFrame.classList.add('web-frame');
            if (showcaseContainer) showcaseContainer.classList.add('web-mode');
            if (browserUrlText && project.webUrl) browserUrlText.textContent = project.webUrl;
            if (browserBadge && project.deviceBadge) browserBadge.textContent = project.deviceBadge;
        } else {
            if (deviceFrame) deviceFrame.classList.remove('web-frame');
            if (showcaseContainer) showcaseContainer.classList.remove('web-mode');
        }

        // 1. Update text panel
        activeProjTitle.textContent = project.title;
        activeProjDesc.textContent = project.description;
        metric1.textContent = project.metrics.val1;
        metric1Lbl.textContent = project.metrics.lbl1;
        metric2.textContent = project.metrics.val2;
        metric2Lbl.textContent = project.metrics.lbl2;

        // Update tags
        activeProjTags.innerHTML = '';
        project.tags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = tag;
            activeProjTags.appendChild(span);
        });

        // Update links
        if (project.links && Array.isArray(project.links)) {
            activeProjLinks.innerHTML = project.links.map(l => `
                <a href="${l.url}" class="btn ${l.primary ? 'btn-primary' : 'btn-outline'} btn-sm" target="_blank" rel="noopener">
                    ${l.icon || `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>`}
                    <span>${l.label}</span>
                </a>
            `).join('');
        } else if (project.link) {
            activeProjLinks.innerHTML = `
                <a href="${project.link}" class="btn btn-primary btn-sm" target="_blank" rel="noopener">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    <span>Google Play Store</span>
                </a>
            `;
        } else {
            activeProjLinks.innerHTML = `
                <span class="badge-pill" style="padding: 8px 16px; background: rgba(255,255,255,0.05); color: var(--text-secondary); border: 1px solid var(--border-color); border-radius: 12px; font-size: 0.8rem; font-weight: 600;">
                    Internal Project / Private Repo
                </span>
            `;
        }

        // 2. Render screens inside simulator
        screenViewport.innerHTML = '';
        project.slides.forEach((slide, index) => {
            const slideDiv = document.createElement('div');
            slideDiv.className = `sim-slide ${index === 0 ? 'active' : ''}`;

            if (slide.type === 'image') {
                const img = document.createElement('img');
                img.className = 'sim-image';
                img.src = slide.src;
                img.alt = `${project.title} screen ${index + 1}`;
                if (slide.fit) img.style.objectFit = slide.fit;
                if (slide.position) img.style.objectPosition = slide.position;
                if (slide.bg) slideDiv.style.background = slide.bg;

                // Fallback for image loading error
                img.onerror = () => {
                    img.style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.className = 'sim-dashboard';
                    fallback.style.justifyContent = 'center';
                    fallback.style.alignItems = 'center';
                    fallback.innerHTML = `<span style="color:var(--text-muted)">Mockup Preview ${index + 1}</span>`;
                    slideDiv.appendChild(fallback);
                };
                slideDiv.appendChild(img);

                if (slide.caption) {
                    const caption = document.createElement('div');
                    caption.className = 'sim-slide-caption';
                    caption.textContent = slide.caption;
                    slideDiv.appendChild(caption);
                }
            } else if (slide.type === 'html') {
                slideDiv.innerHTML = slide.html;
            }
            screenViewport.appendChild(slideDiv);
        });

        // 3. Render Navigation Dots
        carouselNav.innerHTML = '';
        if (project.slides.length > 1) {
            project.slides.forEach((_, idx) => {
                const btn = document.createElement('button');
                btn.className = `nav-dot ${idx === 0 ? 'active' : ''}`;
                btn.setAttribute('aria-label', `Slide ${idx + 1}`);
                btn.setAttribute('data-index', idx);
                btn.addEventListener('click', () => {
                    goToSlide(idx);
                    resetAutoPlay();
                });
                carouselNav.appendChild(btn);
            });
        }
    }

    function goToSlide(idx) {
        const slides = screenViewport.querySelectorAll('.sim-slide');
        const dots = carouselNav.querySelectorAll('.nav-dot');

        if (slides.length === 0) return;

        slides.forEach((slide, i) => {
            slide.classList.remove('active', 'slide-out');
            if (i === currentSlideIndex) {
                slide.classList.add('slide-out');
            }
            if (i === idx) {
                slide.classList.add('active');
            }
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === idx);
        });

        currentSlideIndex = idx;
    }

    function nextSlide() {
        const slides = projects[currentProjectKey].slides;
        if (slides.length <= 1) return;
        let nextIdx = (currentSlideIndex + 1) % slides.length;
        goToSlide(nextIdx);
    }

    // Auto Play Logic
    function startAutoPlay() {
        if (autoPlayInterval) clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(nextSlide, 4500);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    }

    // --- 4. Event Listeners for Selector ---
    projectSelector.addEventListener('click', (e) => {
        const btn = e.target.closest('.selector-btn');
        if (!btn) return;

        // Remove active class from buttons
        projectSelector.querySelectorAll('.selector-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Render project details
        const key = btn.getAttribute('data-project');
        renderProjectScreens(key);
        resetAutoPlay();
    });

    // Initialize Simulator
    renderProjectScreens('voy');
    startAutoPlay();


    // --- 5. Mobile Navbar Collapse ---
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            // Toggle hamburger icon animation
            menuToggle.classList.toggle('active');

            // Simple visual hamburger flip
            const bars = menuToggle.querySelectorAll('.bar');
            if (menuToggle.classList.contains('active')) {
                bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });

        // Close menu on link selection
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                menuToggle.classList.remove('active');
                menuToggle.querySelectorAll('.bar').forEach(b => b.style.transform = 'none');
                menuToggle.querySelectorAll('.bar')[1].style.opacity = '1';
            });
        });
    }

    // --- 6. Scroll Active Nav Link Indicator ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px', // triggers when section fills middle window
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(sec => observer.observe(sec));


    // --- 7. Contact Form Handler with strict Validation ---
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formSuccess = document.getElementById('formSuccess');

    const fields = [
        { id: 'name', errorId: 'nameError', validator: (val) => val.trim().length > 0 },
        { id: 'email', errorId: 'emailError', validator: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) },
        { id: 'subject', errorId: 'subjectError', validator: (val) => val.trim().length > 0 },
        { id: 'message', errorId: 'messageError', validator: (val) => val.trim().length > 0 }
    ];

    if (contactForm) {
        // Clear error classes on focus
        fields.forEach(field => {
            const inputEl = document.getElementById(field.id);
            if (inputEl) {
                inputEl.addEventListener('input', () => {
                    inputEl.parentElement.classList.remove('has-error');
                });
            }
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let hasErrors = false;

            // Run validations
            fields.forEach(field => {
                const inputEl = document.getElementById(field.id);
                const value = inputEl ? inputEl.value : '';
                const isValid = field.validator(value);

                if (!isValid) {
                    inputEl.parentElement.classList.add('has-error');
                    hasErrors = true;
                } else {
                    inputEl.parentElement.classList.remove('has-error');
                }
            });

            if (hasErrors) return;

            // Submit animation
            const btnText = submitBtn.querySelector('span');
            const originalText = btnText.textContent;
            btnText.textContent = "Sending Message...";
            submitBtn.disabled = true;

            // Mock network latency for feedback quality
            setTimeout(() => {
                btnText.textContent = originalText;
                submitBtn.disabled = false;
                formSuccess.style.display = 'flex';
                contactForm.reset();

                // Clear success indicator after 6 seconds
                setTimeout(() => {
                    formSuccess.style.display = 'none';
                }, 6000);
            }, 1800);
        });
    }

    // --- 8. Cybernetic Cursor Radial Glow Effect ---
    // Smooth moving blobs tracking pointer relative to target
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;

        // Calculate coordinate ratios relative to screen size
        const ratioX = (x / window.innerWidth) * 100;
        const ratioY = (y / window.innerHeight) * 100;

        // Subtly shift background glow gradients based on mouse
        document.documentElement.style.setProperty('--mouse-x', `${ratioX}%`);
        document.documentElement.style.setProperty('--mouse-y', `${ratioY}%`);
    });

    // --- 9. Scroll to Top Button Handler ---
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

});
