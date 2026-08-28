/* ==========================================================================
   Manoj Kumar Parida Portfolio Script - Interactions & Dynamic Rendering V2
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // Check if configuration exists
    if (typeof RESUME_DATA === "undefined") {
        console.error("Error: RESUME_DATA is not defined in config.js!");
        return;
    }

    // ==========================================
    // 0. Dynamic Resume Content Loader
    // ==========================================
    function renderResumeData() {
        const data = RESUME_DATA;

        // 1. Navigation Brand Name & Links
        const navBrand = document.getElementById("dynamic-nav-brand");
        if (navBrand) navBrand.textContent = data.brandName;

        const navLinksContainer = document.getElementById("dynamic-nav-links");
        if (navLinksContainer) {
            let linksHtml = "";
            data.navLinks.forEach(link => {
                const downloadAttr = link.download ? "download" : "";
                const btnClass = link.isButton ? 'class="btn-primary"' : "";
                linksHtml += `<a href="${link.href}" ${downloadAttr} ${btnClass}>${link.label}</a>`;
            });
            navLinksContainer.innerHTML = linksHtml;
        }

        // 2. 1st Fold Welcome Note Overlay
        const welcomeNote = document.getElementById("dynamic-welcome-note");
        if (welcomeNote) {
            welcomeNote.innerHTML = `
                <h1 class="welcome-title">${data.welcomeScreen.title}</h1>
                <p class="welcome-subtitle">${data.welcomeScreen.subtitle}</p>
            `;
        }

        // 3. Profile Left Column (Tagline, name, desc, badges, CTAs)
        const profileLeft = document.getElementById("dynamic-profile-left");
        if (profileLeft) {
            let badgesHtml = "";
            if (data.badges && data.badges.length > 0) {
                let badgeCards = "";
                data.badges.forEach(b => {
                    badgeCards += `
                        <div class="badge-card">
                            <span class="badge-accent ${b.accent}">${b.title}</span>
                            <span class="badge-label">${b.label}</span>
                        </div>
                    `;
                });
                badgesHtml = `<div class="hero-badges">${badgeCards}</div>`;
            }

            let ctasHtml = "";
            if (data.profile.ctaExploreLabel || data.profile.ctaTryModelsLabel) {
                ctasHtml = `
                    <div class="hero-ctas">
                        ${data.profile.ctaExploreLabel ? `<a href="#experience" class="btn-cta btn-orange">${data.profile.ctaExploreLabel}</a>` : ""}
                        ${data.profile.ctaTryModelsLabel ? `<a href="#projects" class="btn-cta btn-blue">${data.profile.ctaTryModelsLabel}</a>` : ""}
                    </div>
                `;
            }

            profileLeft.innerHTML = `
                <h3 class="hero-tagline">${data.profile.tagline}</h3>
                <h1 class="hero-title bah2026-title-gradient">${data.profile.name}</h1>
                <p class="hero-desc">${data.profile.description}</p>
                ${badgesHtml}
                ${ctasHtml}
            `;
        }

        // 4. Section Headers Titles Ingestion
        const titleAbout = document.getElementById("dynamic-title-about");
        if (titleAbout) titleAbout.textContent = data.sectionHeaders.about;

        const titleProjects = document.getElementById("dynamic-title-projects");
        if (titleProjects) titleProjects.textContent = data.sectionHeaders.projects;

        const titleSkills = document.getElementById("dynamic-title-skills");
        if (titleSkills) titleSkills.textContent = data.sectionHeaders.skills;

        const titleAchievements = document.getElementById("dynamic-title-achievements");
        if (titleAchievements) titleAchievements.textContent = data.sectionHeaders.achievements;

        const titleArtwork = document.getElementById("dynamic-title-artwork");
        if (titleArtwork) titleArtwork.textContent = data.sectionHeaders.artwork;

        const titleGames = document.getElementById("dynamic-title-games");
        if (titleGames) titleGames.textContent = data.sectionHeaders.games;

        // 5. About Section Details
        const aboutGrid = document.getElementById("dynamic-about-grid");
        if (aboutGrid) {
            let paragraphsHtml = "";
            data.profile.aboutParagraphs.forEach(p => {
                paragraphsHtml += `<p>${p}</p>`;
            });

            aboutGrid.innerHTML = `
                <div class="about-text">
                    ${paragraphsHtml}
                    <div class="about-connect-cta" style="margin-top: 30px;">
                        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=${data.profile.email}&su=Collaboration%20Inquiry%20-%20Manoj%20Kumar%20Parida" target="_blank" rel="noopener noreferrer" class="btn-cta btn-orange" style="display: inline-block;">${data.profile.connectLabel}</a>
                    </div>
                </div>
                <div class="about-metrics">
                    <div class="metric-card border-orange">
                        <h3>${data.profile.btechCgpa}</h3>
                        <p>${data.profile.btechCgpaLabel}</p>
                    </div>
                    <div class="metric-card border-blue">
                        <h3>${data.profile.mtechCgpa}</h3>
                        <p>${data.profile.mtechCgpaLabel}</p>
                    </div>
                </div>
            `;
        }

        // 6. Experience Spotlight (Company, duration and timeline points)
        const expCompany = document.getElementById("dynamic-experience-company");
        if (expCompany) expCompany.textContent = data.experience.company;

        const expSubtitle = document.getElementById("dynamic-experience-subtitle");
        if (expSubtitle) {
            expSubtitle.textContent = `${data.experience.role} | ${data.experience.duration}`;
        }

        const timelinePoints = document.getElementById("dynamic-timeline-points");
        if (timelinePoints) {
            let timelineHtml = "";
            data.experience.points.forEach(pt => {
                timelineHtml += `
                    <div class="timeline-card border-left-${pt.accent}">
                        <h4>${pt.title}</h4>
                        <p>${pt.text}</p>
                    </div>
                `;
            });
            timelinePoints.innerHTML = timelineHtml;
        }

        // 7. NRSC InfoBot RAG Simulator UI Card
        const chatbotSimulator = document.getElementById("dynamic-chatbot-simulator");
        if (chatbotSimulator) {
            let logRowsHtml = "";
            data.simulator.initLogs.forEach(log => {
                logRowsHtml += `<p class="log-info">${log}</p>`;
            });

            let selectOptionsHtml = `<option value="">${data.simulator.selectPlaceholder}</option>`;
            Object.keys(data.simulator.queries).forEach(key => {
                selectOptionsHtml += `<option value="${key}">${data.simulator.queries[key].label}</option>`;
            });

            chatbotSimulator.innerHTML = `
                <div class="terminal-header">
                    <span class="dot red"></span>
                    <span class="dot yellow"></span>
                    <span class="dot green"></span>
                    <span class="terminal-title">${data.simulator.title}</span>
                </div>
                <div class="terminal-body">
                    <div class="terminal-logs" id="terminal-logs">
                        ${logRowsHtml}
                    </div>
                    <div class="chat-display" id="chat-display">
                        <div class="chat-bubble bot">${data.simulator.initGreeting}</div>
                    </div>
                    <div class="simulator-inputs">
                        <select id="sample-queries" class="query-select">
                            ${selectOptionsHtml}
                        </select>
                        <button type="button" id="btn-simulate" class="btn-simulate">${data.simulator.btnLabel}</button>
                    </div>
                </div>
            `;
            // Bind simulator events after building the HTML card
            bindSimulatorEvents();
        }

        // 8. 3D Self Projects Showcase & Interactive Filtering Engine
        const projectsGrid = document.getElementById("dynamic-projects-grid");
        const filterBar = document.getElementById("projects-filter-bar");
        const searchInput = document.getElementById("projects-search-input");
        const countBadge = document.getElementById("projects-count-badge");
        const projectModal = document.getElementById("project-details-modal");
        const btnCloseModal = document.getElementById("btn-close-project-modal");

        let activeCategory = "All Projects";
        let searchQuery = "";

        const categoryIcons = {
            "GenAI & Agentic AI": "🤖",
            "FinTech & Quant Risk": "📈",
            "Machine Learning": "🧠",
            "Product & UX Strategy": "🎯",
            "Operations Research": "⚙️"
        };

        function renderProjectsFilterBar() {
            if (!filterBar || !data.projects || !data.projects.categories) return;
            filterBar.innerHTML = "";

            data.projects.categories.forEach(cat => {
                const btn = document.createElement("button");
                btn.className = `filter-tab-btn ${cat === activeCategory ? 'active' : ''}`;
                btn.textContent = cat;
                btn.addEventListener("click", () => {
                    activeCategory = cat;
                    renderProjectsFilterBar();
                    renderProjectsGrid();
                });
                filterBar.appendChild(btn);
            });
        }

        function renderProjectsGrid() {
            if (!projectsGrid || !data.projects) return;
            projectsGrid.innerHTML = "";

            const projectsList = data.projects.projectsList || [];
            const query = searchQuery.trim().toLowerCase();

            const filteredProjects = projectsList.filter(proj => {
                const matchesCategory = (activeCategory === "All Projects") || (proj.category === activeCategory);
                const matchesSearch = !query || 
                    proj.title.toLowerCase().includes(query) ||
                    proj.category.toLowerCase().includes(query) ||
                    proj.objective.toLowerCase().includes(query) ||
                    (proj.tags && proj.tags.some(t => t.toLowerCase().includes(query)));
                return matchesCategory && matchesSearch;
            });

            if (countBadge) {
                countBadge.textContent = `${filteredProjects.length} ${filteredProjects.length === 1 ? 'Project' : 'Projects'}`;
            }

            if (filteredProjects.length === 0) {
                projectsGrid.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: rgba(255,255,255,0.02); border-radius: 12px; border: 1px solid rgba(255,255,255,0.05);">
                        <p style="font-family: var(--font-heading); color: var(--accent-orange); font-size: 16px; margin-bottom: 8px;">No matching projects found</p>
                        <p style="color: var(--text-slate); font-size: 13px;">Try searching for a different tech stack (e.g. LangChain, XGBoost, Streamlit, MILP)</p>
                    </div>
                `;
                return;
            }

            filteredProjects.forEach(proj => {
                const card = document.createElement("div");
                card.className = "project-card-3d";
                
                // Determine 3D media container (Uploaded image vs generated 3D placeholder)
                let mediaHtml = "";
                if (proj.image) {
                    mediaHtml = `
                        <div class="project-card-image-box">
                            <img src="${proj.image}" alt="${proj.title}" class="proj-img" onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'proj-placeholder-3d\\'><span class=\\'placeholder-icon\\'>${categoryIcons[proj.category] || '🚀'}</span><span class=\\'placeholder-category-tag\\'>${proj.category}</span></div>';">
                        </div>
                    `;
                } else {
                    mediaHtml = `
                        <div class="project-card-image-box">
                            <div class="proj-placeholder-3d">
                                <span class="placeholder-icon">${categoryIcons[proj.category] || '🚀'}</span>
                                <span class="placeholder-category-tag">${proj.category}</span>
                            </div>
                        </div>
                    `;
                }

                // Render tags
                let tagsHtml = "";
                if (proj.tags && proj.tags.length > 0) {
                    proj.tags.slice(0, 4).forEach(tag => {
                        tagsHtml += `<span class="proj-tag">${tag}</span>`;
                    });
                }

                // Check if interactive calculator widget should be embedded inside this project card
                let interactiveHtml = "";
                if (proj.isInteractiveCalculator) {
                    const calcConf = data.projects.calculatorConfig;
                    let dropdownOptionsHtml = "";
                    calcConf.locationOptions.forEach(opt => {
                        dropdownOptionsHtml += `<option value="${opt.value}">${opt.label}</option>`;
                    });

                    interactiveHtml = `
                        <div style="margin-top: 15px; background: rgba(0, 229, 255, 0.03); border: 1px solid rgba(0, 229, 255, 0.2); padding: 16px; border-radius: 10px;">
                            <form id="price-calculator" class="calc-form">
                                <div class="form-group">
                                    <label for="calc-area" style="font-size: 11px; color: var(--accent-blue); font-family: var(--font-heading);">${calcConf.labels.area}</label>
                                    <input type="number" id="calc-area" value="1500" min="500" max="10000" class="input-field" style="padding: 6px 12px; font-size: 13px;">
                                </div>
                                <div class="form-row" style="margin-top: 8px;">
                                    <div class="form-group">
                                        <label for="calc-rooms" style="font-size: 11px; color: var(--accent-blue); font-family: var(--font-heading);">${calcConf.labels.rooms}</label>
                                        <input type="number" id="calc-rooms" value="3" min="1" max="10" class="input-field" style="padding: 6px 12px; font-size: 13px;">
                                    </div>
                                    <div class="form-group">
                                        <label for="calc-location" style="font-size: 11px; color: var(--accent-blue); font-family: var(--font-heading);">${calcConf.labels.location}</label>
                                        <select id="calc-location" class="input-field" style="padding: 6px 12px; font-size: 12px;">
                                            ${dropdownOptionsHtml}
                                        </select>
                                    </div>
                                </div>
                                <button type="button" id="btn-calculate" class="btn-calculate" style="margin-top: 10px; padding: 8px 16px; font-size: 12px;">${calcConf.labels.btnLabel}</button>
                                <div id="calc-result" class="calc-result" style="font-size: 13px; margin-top: 8px;">${calcConf.labels.resultPrefix}<strong>₹ 63,00,000</strong></div>
                            </form>
                        </div>
                    `;
                }

                card.innerHTML = `
                    <div>
                        ${mediaHtml}
                        <div class="project-card-meta">
                            <span class="proj-badge">${proj.category}</span>
                            <span class="proj-date">${proj.date}</span>
                        </div>
                        <h3>${proj.title}</h3>
                        <p class="project-card-desc">${proj.objective}</p>
                        <div class="project-card-tags">
                            ${tagsHtml}
                        </div>
                        ${interactiveHtml}
                    </div>
                    <button class="btn-view-details" data-id="${proj.id}">View Case Study & Metrics ➔</button>
                `;

                // Add 3D Tilt perspective effect
                card.addEventListener("mousemove", (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    const rotateX = ((y - centerY) / centerY) * -8;
                    const rotateY = ((x - centerX) / centerX) * 8;
                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                });

                card.addEventListener("mouseleave", () => {
                    card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
                });

                // Case study modal click listener
                const btnDetails = card.querySelector(".btn-view-details");
                if (btnDetails) {
                    btnDetails.addEventListener("click", () => {
                        openProjectModal(proj);
                    });
                }

                projectsGrid.appendChild(card);
            });

            // Bind calculator if present
            bindCalculatorEvents();
        }

        function openProjectModal(proj) {
            if (!projectModal) return;
            const modalBadge = document.getElementById("modal-project-badge");
            const modalTitle = document.getElementById("modal-project-title");
            const modalBody = document.getElementById("modal-project-body");

            if (modalBadge) modalBadge.textContent = proj.category;
            if (modalTitle) modalTitle.textContent = proj.title;

            let approachListHtml = "";
            if (Array.isArray(proj.approach)) {
                proj.approach.forEach(item => {
                    approachListHtml += `<li>${item}</li>`;
                });
            } else if (proj.approach) {
                approachListHtml = `<li>${proj.approach}</li>`;
            }

            modalBody.innerHTML = `
                <div class="modal-section">
                    <h4>🎯 Objective & Business Goal</h4>
                    <p>${proj.objective}</p>
                </div>
                
                ${approachListHtml ? `
                <div class="modal-section">
                    <h4>🛠️ Technical Approach & Architecture</h4>
                    <ul>${approachListHtml}</ul>
                </div>` : ""}

                ${proj.outcome ? `
                <div class="modal-section section-outcome">
                    <h4>🏆 Benchmark Outcomes & Key Results</h4>
                    <p>${proj.outcome}</p>
                </div>` : ""}

                ${proj.impact ? `
                <div class="modal-section section-impact">
                    <h4>🚀 Business & Operational Impact</h4>
                    <p>${proj.impact}</p>
                </div>` : ""}

                ${proj.tags ? `
                <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px;">
                    ${proj.tags.map(t => `<span class="proj-tag" style="font-size: 12px; padding: 4px 12px;">${t}</span>`).join("")}
                </div>` : ""}
            `;

            projectModal.classList.remove("hidden");
            projectModal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
        }

        function closeProjectModal() {
            if (!projectModal) return;
            projectModal.classList.add("hidden");
            projectModal.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
        }

        if (btnCloseModal) {
            btnCloseModal.addEventListener("click", closeProjectModal);
        }

        if (projectModal) {
            projectModal.addEventListener("click", (e) => {
                if (e.target === projectModal) closeProjectModal();
            });
        }

        if (searchInput) {
            searchInput.addEventListener("input", (e) => {
                searchQuery = e.target.value;
                renderProjectsGrid();
            });
        }

        // Initialize Projects Filter & Grid
        renderProjectsFilterBar();
        renderProjectsGrid();

        // 9. Technical Skills lists categorized
        const skillsGrid = document.getElementById("dynamic-skills-grid");
        if (skillsGrid) {
            let skillsHtml = "";
            data.skills.forEach(cat => {
                let tagsHtml = "";
                cat.items.forEach(item => {
                    tagsHtml += `<span class="skill-tag">${item}</span>`;
                });
                skillsHtml += `
                    <div class="skill-category">
                        <h3>${cat.category}</h3>
                        <div class="skill-tags">
                            ${tagsHtml}
                        </div>
                    </div>
                `;
            });
            skillsGrid.innerHTML = skillsHtml;
        }

        // 10. Achievements Section
        const achievementsTimeline = document.getElementById("dynamic-achievements-timeline");
        if (achievementsTimeline) {
            let achHtml = "";
            data.achievements.forEach(ach => {
                achHtml += `
                    <div class="achievement-item">
                        <div class="ach-badge border-${ach.accent}">${ach.badge}</div>
                        <div class="ach-content">
                            <h4>${ach.title}</h4>
                            <p>${ach.text}</p>
                        </div>
                    </div>
                `;
            });
            achievementsTimeline.innerHTML = achHtml;
        }

        // 11. Creative Artwork Quote
        const artworkNote = document.getElementById("dynamic-artwork-note");
        if (artworkNote && data.artworkQuote) {
            artworkNote.innerHTML = `
                <div class="artwork-quote-card">
                    <p class="artwork-quote">“${data.artworkQuote.text}”</p>
                    <span class="artwork-author">— ${data.artworkQuote.author}</span>
                </div>
            `;
        }

        // 12. Footer Copyright & Contact Info
        const footer = document.getElementById("dynamic-footer");
        if (footer) {
            footer.innerHTML = `
                <p>${data.footer.copyright}</p>
                <p class="footer-contacts">${data.profile.email} | ${data.profile.phone} | ${data.profile.location}</p>
                <div class="footer-socials" style="margin-top: 15px; display: flex; justify-content: center; gap: 20px;">
                    <a href="https://www.linkedin.com/in/manoj-kumar-parida-335804201" target="_blank" aria-label="LinkedIn" style="color: #00e5ff; transition: all 0.3s;">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                        </svg>
                    </a>
                    <a href="https://github.com/Manoj8763" target="_blank" aria-label="GitHub" style="color: #00e5ff; transition: all 0.3s;">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                    </a>
                    <a href="https://www.instagram.com/ai_iitian_vehicles/" target="_blank" aria-label="Instagram" style="color: #00e5ff; transition: all 0.3s;">
                        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                    </a>
                </div>
            `;
            
            // Add hover effects dynamically
            const style = document.createElement('style');
            style.innerHTML = `
                .footer-socials a:hover {
                    color: #fff !important;
                    filter: drop-shadow(0 0 8px #00e5ff);
                    transform: scale(1.1);
                }
            `;
            document.head.appendChild(style);
        }

        // 13. Dynamic Theme Switcher Loader
        const themeSwitcher = document.getElementById("dynamic-theme-switcher");
        if (themeSwitcher && data.themeSettings) {
            let optionsHtml = "";
            data.themeSettings.themes.forEach(t => {
                optionsHtml += `
                    <button class="theme-option" data-theme="${t.className}">
                        <div class="theme-color-preview">
                            <span class="color-dot" style="background-color: ${t.color1};"></span>
                            <span class="color-dot" style="background-color: ${t.color2};"></span>
                        </div>
                        <span>${t.name}</span>
                    </button>
                `;
            });

            themeSwitcher.innerHTML = `
                <button id="btn-theme-toggle" class="btn-theme-toggle" aria-haspopup="true" aria-expanded="false">
                    <svg class="icon-palette" viewBox="0 0 24 24" width="18" height="18" style="fill: currentColor; vertical-align: middle;">
                        <path d="M12 2A10 10 0 0 0 2 12a10 10 0 0 0 10 10c1.04 0 2-.14 2.87-.4a3 3 0 0 1-.87-2.1c0-1.66 1.34-3 3-3h1.9c1.07 0 2-.85 2-1.9a1 1 0 0 0-.25-.66A9.92 9.92 0 0 0 22 12A10 10 0 0 0 12 2m0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4m-5 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4m0 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4m10-4a2 2 0 1 1-2-2 2 2 0 0 1 2 2z"/>
                    </svg>
                    <span>${data.themeSettings.switcherLabel}</span>
                </button>
                <div id="theme-dropdown" class="theme-dropdown">
                    ${optionsHtml}
                </div>
            `;

            bindThemeSwitcherEvents();
        }
    }

    // ==========================================
    // Theme Switcher Event Bindings & Initializer
    // ==========================================
    function bindThemeSwitcherEvents() {
        const toggleBtn = document.getElementById("btn-theme-toggle");
        const dropdown = document.getElementById("theme-dropdown");

        if (!toggleBtn || !dropdown) return;

        // Toggle dropdown open/close
        toggleBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const isOpen = dropdown.classList.toggle("show");
            toggleBtn.setAttribute("aria-expanded", isOpen);
        });

        // Close dropdown when clicking outside
        window.addEventListener("click", () => {
            if (dropdown.classList.contains("show")) {
                dropdown.classList.remove("show");
                toggleBtn.setAttribute("aria-expanded", "false");
            }
        });

        // Handle option clicks
        const options = dropdown.querySelectorAll(".theme-option");
        options.forEach(opt => {
            opt.addEventListener("click", (e) => {
                e.stopPropagation();
                const targetTheme = opt.getAttribute("data-theme");
                
                // Clear existing theme classes from body
                RESUME_DATA.themeSettings.themes.forEach(t => {
                    document.body.classList.remove(t.className);
                });

                // Apply new theme class
                document.body.classList.add(targetTheme);
                localStorage.setItem("selected-theme", targetTheme);
                
                dropdown.classList.remove("show");
                toggleBtn.setAttribute("aria-expanded", "false");
            });
        });

        // Load saved theme on boot
        const savedTheme = localStorage.getItem("selected-theme") || "theme-space-tech";
        // Verify savedTheme is in our list
        const isValid = RESUME_DATA.themeSettings.themes.some(t => t.className === savedTheme);
        if (isValid) {
            document.body.classList.add(savedTheme);
        } else {
            document.body.classList.add("theme-space-tech");
        }
    }

    // Initialize Content compilation
    renderResumeData();


    // ==========================================
    // 1. NRSC InfoBot Pipeline Simulator Events
    // ==========================================
    function bindSimulatorEvents() {
        const sampleQueries = document.getElementById("sample-queries");
        const btnSimulate = document.getElementById("btn-simulate");
        const chatDisplay = document.getElementById("chat-display");
        const terminalLogs = document.getElementById("terminal-logs");

        if (!btnSimulate) return;

        btnSimulate.addEventListener("click", () => {
            const selectedValue = sampleQueries.value;
            if (!selectedValue) {
                alert("Please choose a sample query from the dropdown to run the simulation!");
                return;
            }

            const data = RESUME_DATA.simulator.queries[selectedValue];
            
            // Append User query bubble to simulator chat screen
            appendChatBubble("user", data.label);
            
            // Clear previous terminal console rows
            terminalLogs.innerHTML = "";
            sampleQueries.value = "";
            btnSimulate.disabled = true;

            // Print Logs Sequentially in the Simulator terminal console
            let logIndex = 0;
            const logInterval = setInterval(() => {
                if (logIndex < data.logs.length) {
                    const logLine = document.createElement("p");
                    logLine.className = "log-info";
                    logLine.textContent = data.logs[logIndex];
                    terminalLogs.appendChild(logLine);
                    terminalLogs.scrollTop = terminalLogs.scrollHeight;
                    logIndex++;
                } else {
                    clearInterval(logInterval);
                    
                    // Render chatbot answer bubble
                    setTimeout(() => {
                        appendChatBubble("bot", data.answer);
                        btnSimulate.disabled = false;
                    }, 400);
                }
            }, 500);
        });

        function appendChatBubble(sender, text) {
            const bubble = document.createElement("div");
            bubble.className = `chat-bubble ${sender}`;
            bubble.innerHTML = text;
            chatDisplay.appendChild(bubble);
            chatDisplay.scrollTop = chatDisplay.scrollHeight;
        }
    }


    // ==========================================
    // 2. Real Estate Price Predictor Events
    // ==========================================
    function bindCalculatorEvents() {
        const calcArea = document.getElementById("calc-area");
        const calcRooms = document.getElementById("calc-rooms");
        const calcLocation = document.getElementById("calc-location");
        const btnCalculate = document.getElementById("btn-calculate");
        const calcResult = document.getElementById("calc-result");

        if (!btnCalculate) return;

        btnCalculate.addEventListener("click", () => {
            const area = parseFloat(calcArea.value) || 0;
            const rooms = parseInt(calcRooms.value) || 0;
            const multiplier = parseFloat(calcLocation.value) || 1.0;

            if (area <= 0 || rooms <= 0) {
                alert("Please input positive values for Area and Rooms!");
                return;
            }

            const calcConf = RESUME_DATA.projects.calculatorConfig || {};
            const params = calcConf.modelParameters || { basePricePerSqFt: 3500, roomPremium: 180000 };
            
            // Decision Tree simulated regression valuation
            const predictedValuation = ((area * params.basePricePerSqFt) + (rooms * params.roomPremium)) * multiplier;
            
            // Format valuation currency to Indian standard
            const formattedVal = new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0
            }).format(predictedValuation);

            const prefix = (calcConf.labels && calcConf.labels.resultPrefix) ? calcConf.labels.resultPrefix : "Estimated Valuation: ";
            calcResult.innerHTML = `${prefix}<strong>${formattedVal}</strong>`;
        });
    }

    // ==========================================
    // Arcade Games Hub Manager (Router & Engines)
    // ==========================================
    let activeGame = "snake";
    let gameDifficulty = "medium"; // Global difficulty tracker: easy, medium, hard
    
    function initArcadeHub() {
        const tabs = document.querySelectorAll(".arcade-tab-btn");
        const views = document.querySelectorAll(".game-view");
        const scrollContainer = document.getElementById("arcade-tabs-scroll-container");
        const slideLeftBtn = document.getElementById("btn-tabs-slide-left");
        const slideRightBtn = document.getElementById("btn-tabs-slide-right");
        const difficultySelect = document.getElementById("cabinet-difficulty");
        const arcadeScreen = document.querySelector(".arcade-screen");

        // Track difficulty configuration
        if (difficultySelect) {
            gameDifficulty = difficultySelect.value;
            difficultySelect.addEventListener("change", () => {
                gameDifficulty = difficultySelect.value;
                // Stop active games to force restart on new difficulty setting
                stopAllGames();
                initActiveGame();
                playBeep(440, "sine", 0.08);
            });
        }

        // Left Click (Fire) & Right Click (Pause) Viewport bindings
        if (arcadeScreen) {
            arcadeScreen.addEventListener("contextmenu", (e) => {
                e.preventDefault();
            });

            arcadeScreen.addEventListener("mousedown", (e) => {
                if (e.button === 0) {
                    // Left Click -> FIRE (if not paused)
                    if (gamePaused) return;
                    if (activeGame === "shooter") {
                        fireLaser();
                    } else if (activeGame === "fighter") {
                        triggerFighterAttack();
                    } else if (activeGame === "flappy") {
                        handleDirectionInput("up");
                    }
                } else if (e.button === 2) {
                    // Right Click -> TOGGLE PAUSE
                    e.preventDefault();
                    togglePause();
                }
            });
        }

        // Hook up physical controller buttons
        const btnPause = document.getElementById("btn-action-pause");
        const btnEnd = document.getElementById("btn-action-end");

        if (btnPause) {
            btnPause.addEventListener("click", () => {
                togglePause();
            });
        }

        if (btnEnd) {
            btnEnd.addEventListener("click", () => {
                stopAllGames();
            });
        }

        tabs.forEach(tab => {
            tab.addEventListener("click", () => {
                const targetGame = tab.getAttribute("data-game");
                
                // Switch tabs
                tabs.forEach(t => t.classList.remove("active"));
                tab.classList.add("active");

                // Switch view containers
                views.forEach(v => v.classList.remove("active"));
                const targetView = document.getElementById(`game-view-${targetGame}`);
                if (targetView) targetView.classList.add("active");

                // Stop previous game loops and start target game
                stopAllGames();
                activeGame = targetGame;
                initActiveGame();
            });
        });

        // Tab sliding logic for next/prev arrows
        if (scrollContainer && slideLeftBtn && slideRightBtn) {
            slideLeftBtn.addEventListener("click", () => {
                scrollContainer.scrollLeft -= 160;
                playBeep(440, "sine", 0.04);
            });
            slideRightBtn.addEventListener("click", () => {
                scrollContainer.scrollLeft += 160;
                playBeep(440, "sine", 0.04);
            });
        }

        // Initialize D-pad events
        bindDpadControls();

        // Boot default game (Snake)
        initActiveGame();
    }

    function stopAllGames() {
        gamePaused = false;
        const pauseScreen = document.getElementById("game-paused-screen");
        if (pauseScreen) pauseScreen.classList.add("hidden");

        stopSnakeGame();
        stopShooterGame();
        resetTicTacToe();
        stopLudoGame();
        stopFighterGame();
        stopBreakerGame();
        stopTetrisGame();
        stopFlappyGame();
    }

    function togglePause() {
        if (!isGameActive()) return;
        gamePaused = !gamePaused;
        const pauseScreen = document.getElementById("game-paused-screen");
        if (pauseScreen) {
            if (gamePaused) {
                pauseScreen.classList.remove("hidden");
                playBeep(330, "sine", 0.08);
            } else {
                pauseScreen.classList.add("hidden");
                playBeep(440, "sine", 0.06);
            }
        }
    }

    function isGameActive() {
        // Return true if any of the game states are currently active
        return snakeRunning || shooterRunning || ludoRunning || fighterRunning || breakerRunning || tetrisRunning || flappyRunning;
    }

    function initActiveGame() {
        if (activeGame === "snake") {
            initSnakeGame();
        } else if (activeGame === "shooter") {
            initShooterGame();
        } else if (activeGame === "tictactoe") {
            initTicTacToe();
        } else if (activeGame === "ludo") {
            initLudoGame();
        } else if (activeGame === "fighter") {
            initFighterGame();
        } else if (activeGame === "breaker") {
            initBreakerGame();
        } else if (activeGame === "tetris") {
            initTetrisGame();
        } else if (activeGame === "flappy") {
            initFlappyGame();
        }
    }

    // Web Audio Synthesizer blip notes
    let audioCtx = null;
    function playBeep(freq, type = "sine", duration = 0.1) {
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === "suspended") {
                audioCtx.resume();
            }
            const osc = audioCtx.createOscillator();
            const gainNode = audioCtx.createGain();
            
            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            
            gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
            
            osc.connect(gainNode);
            gainNode.connect(audioCtx.destination);
            
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {
            // Audio Context blocked or not supported
        }
    }

    // Get current theme color parameters for canvas drawing
    function getThemeColor(variable, fallback) {
        const color = getComputedStyle(document.body).getPropertyValue(variable).trim();
        return color || fallback;
    }

    // ==========================================
    // GAME 1: SPACE SNAKE ENGINE
    // ==========================================
    const snakeCanvas = document.getElementById("snake-canvas");
    const snakeCtx = snakeCanvas ? snakeCanvas.getContext("2d") : null;
    const snakeStartScreen = document.getElementById("snake-start-screen");
    const btnStartSnake = document.getElementById("btn-start-snake");
    const snakeScoreVal = document.getElementById("snake-score-val");
    const snakeHighVal = document.getElementById("snake-high-val");

    let snake = [];
    let food = {};
    let dx = 20;
    let dy = 0;
    let snakeScore = 0;
    let snakeHighScore = parseInt(localStorage.getItem("snake-highscore")) || 0;
    let snakeGameInterval = null;
    let snakeRunning = false;
    const gridScale = 20;

    if (snakeHighVal) snakeHighVal.textContent = snakeHighScore;

    function initSnakeGame() {
        if (!snakeCanvas) return;
        drawSnakePlaceholder();
        btnStartSnake.onclick = () => {
            startSnakeGame();
        };
    }

    function drawSnakePlaceholder() {
        snakeCtx.fillStyle = "#020308";
        snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
        snakeCtx.strokeStyle = "rgba(255, 123, 0, 0.2)";
        snakeCtx.strokeRect(0, 0, snakeCanvas.width, snakeCanvas.height);
    }

    function startSnakeGame() {
        if (snakeRunning) return;
        snakeRunning = true;
        if (snakeStartScreen) snakeStartScreen.classList.add("hidden");
        snakeScore = 0;
        if (snakeScoreVal) snakeScoreVal.textContent = snakeScore;
        
        dx = gridScale;
        dy = 0;
        snake = [
            { x: gridScale * 5, y: gridScale * 5 },
            { x: gridScale * 4, y: gridScale * 5 },
            { x: gridScale * 3, y: gridScale * 5 }
        ];
        generateSnakeFood();

        playBeep(440, "triangle", 0.15);
        
        clearInterval(snakeGameInterval);
        let snakeSpeed = 110;
        if (gameDifficulty === "easy") snakeSpeed = 150;
        if (gameDifficulty === "hard") snakeSpeed = 70;
        snakeGameInterval = setInterval(snakeGameTick, snakeSpeed);
    }

    function generateSnakeFood() {
        food = {
            x: Math.floor(Math.random() * (snakeCanvas.width / gridScale)) * gridScale,
            y: Math.floor(Math.random() * (snakeCanvas.height / gridScale)) * gridScale
        };
        // Verify food doesn't spawn on snake body
        snake.forEach(part => {
            if (part.x === food.x && part.y === food.y) {
                generateSnakeFood();
            }
        });
    }

    function snakeGameTick() {
        if (gamePaused) return;
        // Move snake head
        const head = { x: snake[0].x + dx, y: snake[0].y + dy };
        
        // Wall Collision boundary check
        if (head.x < 0 || head.x >= snakeCanvas.width || head.y < 0 || head.y >= snakeCanvas.height) {
            endSnakeGame();
            return;
        }

        // Tail collision check
        for (let i = 0; i < snake.length; i++) {
            if (snake[i].x === head.x && snake[i].y === head.y) {
                endSnakeGame();
                return;
            }
        }

        snake.unshift(head);

        // Check if food eaten
        if (head.x === food.x && head.y === food.y) {
            snakeScore += 10;
            if (snakeScoreVal) snakeScoreVal.textContent = snakeScore;
            if (snakeScore > snakeHighScore) {
                snakeHighScore = snakeScore;
                localStorage.setItem("snake-highscore", snakeHighScore);
                if (snakeHighVal) snakeHighVal.textContent = snakeHighScore;
            }
            playBeep(660, "sine", 0.08);
            generateSnakeFood();
        } else {
            snake.pop();
        }

        // Render Canvas
        drawSnakeBoard();
    }

    function drawSnakeBoard() {
        // Draw background
        snakeCtx.fillStyle = "#05060b";
        snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);

        // Fetch dynamic theme variables
        const colorPrimary = getThemeColor("--accent-orange", "#ff7b00");
        const colorSecondary = getThemeColor("--accent-blue", "#00d2ff");

        // Draw grid lines (subtle dark backing)
        snakeCtx.strokeStyle = "rgba(255, 255, 255, 0.02)";
        for (let x = 0; x < snakeCanvas.width; x += gridScale) {
            snakeCtx.beginPath();
            snakeCtx.moveTo(x, 0);
            snakeCtx.lineTo(x, snakeCanvas.height);
            snakeCtx.stroke();
        }
        for (let y = 0; y < snakeCanvas.height; y += gridScale) {
            snakeCtx.beginPath();
            snakeCtx.moveTo(0, y);
            snakeCtx.lineTo(snakeCanvas.width, y);
            snakeCtx.stroke();
        }

        // Draw food pellet
        snakeCtx.fillStyle = colorPrimary;
        snakeCtx.shadowColor = colorPrimary;
        snakeCtx.shadowBlur = 8;
        snakeCtx.beginPath();
        snakeCtx.arc(food.x + gridScale/2, food.y + gridScale/2, gridScale/2.5, 0, Math.PI * 2);
        snakeCtx.fill();

        // Draw snake parts
        snake.forEach((part, index) => {
            // Head glows differently than tail
            snakeCtx.fillStyle = index === 0 ? colorSecondary : "rgba(" + (index % 2 === 0 ? "255,255,255" : "0,210,255") + ",0.8)";
            snakeCtx.shadowColor = colorSecondary;
            snakeCtx.shadowBlur = index === 0 ? 10 : 0;
            snakeCtx.fillRect(part.x + 1, part.y + 1, gridScale - 2, gridScale - 2);
        });

        // Reset shadow blurs
        snakeCtx.shadowBlur = 0;
    }

    function endSnakeGame() {
        snakeRunning = false;
        clearInterval(snakeGameInterval);
        playBeep(220, "sawtooth", 0.3);
        if (snakeStartScreen) {
            snakeStartScreen.classList.remove("hidden");
            snakeStartScreen.querySelector("h3").textContent = "GAME OVER";
            snakeStartScreen.querySelector("p").innerHTML = `Your Score: <strong>${snakeScore}</strong>`;
            snakeStartScreen.querySelector("button").textContent = "Re-Insert Coin (Play)";
        }
    }

    function stopSnakeGame() {
        snakeRunning = false;
        clearInterval(snakeGameInterval);
        if (snakeStartScreen) {
            snakeStartScreen.classList.remove("hidden");
            snakeStartScreen.querySelector("h3").textContent = "SPACE SNAKE";
            snakeStartScreen.querySelector("p").textContent = "Eat space dust, avoid walls and your own tail!";
            snakeStartScreen.querySelector("button").textContent = "Insert Coin (Play)";
        }
    }

    // ==========================================
    // GAME 2: STAR FIGHTER ENGINE
    // ==========================================
    const shooterCanvas = document.getElementById("shooter-canvas");
    const shooterCtx = shooterCanvas ? shooterCanvas.getContext("2d") : null;
    const shooterStartScreen = document.getElementById("shooter-start-screen");
    const btnStartShooter = document.getElementById("btn-start-shooter");
    const shooterScoreVal = document.getElementById("shooter-score-val");
    const shooterHighVal = document.getElementById("shooter-high-val");

    let playerX = 180;
    const playerWidth = 32;
    const playerHeight = 24;
    let lasers = [];
    let asteroids = [];
    let particleExplosions = [];
    let shooterScore = 0;
    let shooterHighScore = parseInt(localStorage.getItem("shooter-highscore")) || 0;
    let shooterGameInterval = null;
    let asteroidSpawnTimer = 0;
    let shooterRunning = false;

    if (shooterHighVal) shooterHighVal.textContent = shooterHighScore;

    function initShooterGame() {
        if (!shooterCanvas) return;
        drawShooterPlaceholder();
        btnStartShooter.onclick = () => {
            startShooterGame();
        };
    }

    function drawShooterPlaceholder() {
        shooterCtx.fillStyle = "#020308";
        shooterCtx.fillRect(0, 0, shooterCanvas.width, shooterCanvas.height);
        shooterCtx.strokeStyle = "rgba(0, 210, 255, 0.2)";
        shooterCtx.strokeRect(0, 0, shooterCanvas.width, shooterCanvas.height);
    }

    function startShooterGame() {
        if (shooterRunning) return;
        shooterRunning = true;
        if (shooterStartScreen) shooterStartScreen.classList.add("hidden");
        shooterScore = 0;
        if (shooterScoreVal) shooterScoreVal.textContent = shooterScore;
        
        playerX = (shooterCanvas.width - playerWidth) / 2;
        lasers = [];
        asteroids = [];
        particleExplosions = [];
        asteroidSpawnTimer = 0;

        playBeep(520, "sine", 0.15);
        
        clearInterval(shooterGameInterval);
        shooterGameInterval = setInterval(shooterGameTick, 20);
    }

    function fireLaser() {
        if (!shooterRunning) return;
        lasers.push({
            x: playerX + playerWidth / 2 - 2,
            y: shooterCanvas.height - playerHeight - 10,
            w: 4,
            h: 12,
            speed: 7
        });
        playBeep(880, "sawtooth", 0.05);
    }

    function spawnAsteroid() {
        let speedMult = 1.0;
        if (gameDifficulty === "easy") speedMult = 0.7;
        if (gameDifficulty === "hard") speedMult = 1.45;
        asteroids.push({
            x: Math.random() * (shooterCanvas.width - 24),
            y: -30,
            w: 24 + Math.random() * 12,
            h: 24 + Math.random() * 12,
            speed: (2 + Math.random() * 2) * speedMult
        });
    }

    function createExplosion(x, y, color) {
        for (let i = 0; i < 8; i++) {
            particleExplosions.push({
                x: x,
                y: y,
                dx: (Math.random() - 0.5) * 4,
                dy: (Math.random() - 0.5) * 4,
                life: 15,
                color: color
            });
        }
    }

    function shooterGameTick() {
        if (gamePaused) return;
        // Spawn asteroids
        asteroidSpawnTimer++;
        let spawnRate = 45;
        if (gameDifficulty === "easy") spawnRate = 65;
        if (gameDifficulty === "hard") spawnRate = 25;
        if (asteroidSpawnTimer % spawnRate === 0) {
            spawnAsteroid();
        }

        // 1. Move lasers
        lasers.forEach((l, i) => {
            l.y -= l.speed;
            if (l.y < 0) lasers.splice(i, 1);
        });

        // 2. Move asteroids
        asteroids.forEach((ast, i) => {
            ast.y += ast.speed;
            
            // Check collision with player
            const pY = shooterCanvas.height - playerHeight - 5;
            if (ast.x < playerX + playerWidth &&
                ast.x + ast.w > playerX &&
                ast.y < pY + playerHeight &&
                ast.y + ast.h > pY) {
                endShooterGame();
                return;
            }

            // Remove out of bounds
            if (ast.y > shooterCanvas.height) {
                asteroids.splice(i, 1);
            }
        });

        // 3. Collision checks (laser hits asteroid)
        lasers.forEach((laser, lIdx) => {
            asteroids.forEach((ast, aIdx) => {
                if (laser.x < ast.x + ast.w &&
                    laser.x + laser.w > ast.x &&
                    laser.y < ast.y + ast.h &&
                    laser.y + laser.h > ast.y) {
                    
                    // Hit!
                    createExplosion(ast.x + ast.w/2, ast.y + ast.h/2, getThemeColor("--accent-orange", "#ff7b00"));
                    playBeep(330, "triangle", 0.08);
                    
                    lasers.splice(lIdx, 1);
                    asteroids.splice(aIdx, 1);
                    
                    shooterScore += 15;
                    if (shooterScoreVal) shooterScoreVal.textContent = shooterScore;

                    if (shooterScore > shooterHighScore) {
                        shooterHighScore = shooterScore;
                        localStorage.setItem("shooter-highscore", shooterHighScore);
                        if (shooterHighVal) shooterHighVal.textContent = shooterHighScore;
                    }
                }
            });
        });

        // 4. Update particles
        particleExplosions.forEach((p, i) => {
            p.x += p.dx;
            p.y += p.dy;
            p.life--;
            if (p.life <= 0) particleExplosions.splice(i, 1);
        });

        // Draw Canvas Board
        drawShooterBoard();
    }

    function drawShooterBoard() {
        shooterCtx.fillStyle = "#05060b";
        shooterCtx.fillRect(0, 0, shooterCanvas.width, shooterCanvas.height);

        const colorPrimary = getThemeColor("--accent-orange", "#ff7b00");
        const colorSecondary = getThemeColor("--accent-blue", "#00d2ff");

        // Draw space stars
        shooterCtx.fillStyle = "rgba(255,255,255,0.1)";
        for (let i = 0; i < 15; i++) {
            const x = (Math.sin(i * 123.45) + 1) * 200;
            const y = ((Math.cos(i * 987.6) + 1) * 200 + (shooterScore / 2)) % shooterCanvas.height;
            shooterCtx.fillRect(x, y, 1.5, 1.5);
        }

        // Draw lasers
        shooterCtx.fillStyle = colorSecondary;
        lasers.forEach(l => {
            shooterCtx.fillRect(l.x, l.y, l.w, l.h);
        });

        // Draw asteroids
        shooterCtx.fillStyle = "#334155";
        shooterCtx.strokeStyle = "rgba(255,255,255,0.08)";
        asteroids.forEach(ast => {
            shooterCtx.fillRect(ast.x, ast.y, ast.w, ast.h);
            shooterCtx.strokeRect(ast.x, ast.y, ast.w, ast.h);
        });

        // Draw particle explosions
        particleExplosions.forEach(p => {
            shooterCtx.fillStyle = p.color;
            shooterCtx.fillRect(p.x, p.y, 3, 3);
        });

        // Draw Player Rocket Ship
        const pY = shooterCanvas.height - playerHeight - 5;
        shooterCtx.fillStyle = colorPrimary;
        // Nose Cone
        shooterCtx.beginPath();
        shooterCtx.moveTo(playerX + playerWidth/2, pY);
        shooterCtx.lineTo(playerX + playerWidth, pY + playerHeight);
        shooterCtx.lineTo(playerX, pY + playerHeight);
        shooterCtx.closePath();
        shooterCtx.fill();

        // Thruster flame particles
        if (Math.random() > 0.3) {
            shooterCtx.fillStyle = colorSecondary;
            shooterCtx.fillRect(playerX + playerWidth/2 - 3, pY + playerHeight, 6, 4);
        }
    }

    function endShooterGame() {
        shooterRunning = false;
        clearInterval(shooterGameInterval);
        playBeep(180, "sawtooth", 0.45);
        if (shooterStartScreen) {
            shooterStartScreen.classList.remove("hidden");
            shooterStartScreen.querySelector("h3").textContent = "GAME OVER";
            shooterStartScreen.querySelector("p").innerHTML = `Your Score: <strong>${shooterScore}</strong>`;
            shooterStartScreen.querySelector("button").textContent = "Re-Launch Fighter (Play)";
        }
    }

    function stopShooterGame() {
        shooterRunning = false;
        clearInterval(shooterGameInterval);
        if (shooterStartScreen) {
            shooterStartScreen.classList.remove("hidden");
            shooterStartScreen.querySelector("h3").textContent = "STAR FIGHTER";
            shooterStartScreen.querySelector("p").textContent = "Arrow keys to move, Space/Shoot button to fire lasers.";
            shooterStartScreen.querySelector("button").textContent = "Launch Fighter (Play)";
        }
    }

    // ==========================================
    // GAME 3: NEON TIC-TAC-TOE ENGINE
    // ==========================================
    const tttBoard = document.getElementById("ttt-board");
    const tttCells = document.querySelectorAll(".ttt-cell");
    const tttRestartScreen = document.getElementById("ttt-restart-screen");
    const tttResultText = document.getElementById("ttt-result-text");
    const btnRestartTtt = document.getElementById("btn-restart-ttt");
    const tttStatusLabel = document.getElementById("ttt-status-label");

    let tttBoardState = ["", "", "", "", "", "", "", "", ""];
    let isTttGameOver = false;

    function initTicTacToe() {
        if (!tttBoard) return;
        resetTicTacToe();
        
        tttCells.forEach(cell => {
            cell.onclick = (e) => {
                const idx = parseInt(cell.getAttribute("data-index"));
                if (tttBoardState[idx] !== "" || isTttGameOver) return;
                
                // Player Move
                makeTttMove(idx, "X");
                playBeep(480, "sine", 0.08);

                if (!checkTttGameStatus()) {
                    // Smart AI response
                    setTimeout(makeSmartAiMove, 350);
                }
            };
        });

        if (btnRestartTtt) {
            btnRestartTtt.onclick = () => {
                resetTicTacToe();
            };
        }
    }

    function makeTttMove(index, marker) {
        tttBoardState[index] = marker;
        const cell = tttCells[index];
        cell.textContent = marker;
        cell.classList.add(marker === "X" ? "x-val" : "o-val");
    }

    function resetTicTacToe() {
        tttBoardState = ["", "", "", "", "", "", "", "", ""];
        isTttGameOver = false;
        tttCells.forEach(cell => {
            cell.textContent = "";
            cell.className = "ttt-cell";
        });
        if (tttRestartScreen) tttRestartScreen.classList.add("hidden");
        if (tttStatusLabel) tttStatusLabel.textContent = "Your Turn (X)";
    }

    // Smart AI logic using heuristics (check wins, block losses, select corners)
    function makeSmartAiMove() {
        if (isTttGameOver) return;

        let targetMove = null;
        let randomChance = 0.0;
        if (gameDifficulty === "easy") randomChance = 0.75;
        if (gameDifficulty === "medium") randomChance = 0.3;

        // Decides whether to use heuristic logic or make a random move
        if (Math.random() > randomChance) {
            // 1. Check if AI can win in this turn
            targetMove = findWinningMove("O");
            
            // 2. Block player if player is about to win
            if (targetMove === null) {
                targetMove = findWinningMove("X");
            }

            // 3. Choose center if available
            if (targetMove === null && tttBoardState[4] === "") {
                targetMove = 4;
            }

            // 4. Choose opposite corners
            if (targetMove === null) {
                const corners = [0, 2, 6, 8];
                const emptyCorners = corners.filter(c => tttBoardState[c] === "");
                if (emptyCorners.length > 0) {
                    targetMove = emptyCorners[Math.floor(Math.random() * emptyCorners.length)];
                }
            }
        }

        // 5. Choose any random empty cell if targetMove is still null
        if (targetMove === null) {
            const emptyCells = tttBoardState.map((val, idx) => val === "" ? idx : null).filter(val => val !== null);
            if (emptyCells.length > 0) {
                targetMove = emptyCells[Math.floor(Math.random() * emptyCells.length)];
            }
        }

        if (targetMove !== null) {
            makeTttMove(targetMove, "O");
            playBeep(380, "sine", 0.08);
            checkTttGameStatus();
        }
    }

    function findWinningMove(player) {
        const winCombos = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];

        for (let combo of winCombos) {
            const [a, b, c] = combo;
            if (tttBoardState[a] === player && tttBoardState[b] === player && tttBoardState[c] === "") return c;
            if (tttBoardState[a] === player && tttBoardState[c] === player && tttBoardState[b] === "") return b;
            if (tttBoardState[b] === player && tttBoardState[c] === player && tttBoardState[a] === "") return a;
        }
        return null;
    }

    function checkTttGameStatus() {
        const winCombos = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];

        for (let combo of winCombos) {
            const [a, b, c] = combo;
            if (tttBoardState[a] !== "" && tttBoardState[a] === tttBoardState[b] && tttBoardState[a] === tttBoardState[c]) {
                endTttGame(tttBoardState[a]);
                return true;
            }
        }

        // Check Draw
        if (!tttBoardState.includes("")) {
            endTttGame("draw");
            return true;
        }

        return false;
    }

    function endTttGame(result) {
        isTttGameOver = true;
        if (tttRestartScreen) {
            tttRestartScreen.classList.remove("hidden");
            if (result === "X") {
                tttResultText.textContent = "YOU WIN!";
                tttResultText.style.color = "var(--accent-orange)";
                playBeep(660, "sine", 0.2);
            } else if (result === "O") {
                tttResultText.textContent = "AI WINS!";
                tttResultText.style.color = "var(--accent-blue)";
                playBeep(200, "sawtooth", 0.3);
            } else {
                tttResultText.textContent = "DRAW GAME";
                tttResultText.style.color = "var(--text-white)";
                playBeep(350, "triangle", 0.25);
            }
        }
        if (tttStatusLabel) tttStatusLabel.textContent = "Game Over";
    }

    // ==========================================
    // Arcade Mobile D-pad & Buttons Listeners
    // ==========================================
    function bindDpadControls() {
        const btnUp = document.getElementById("btn-ctrl-up");
        const btnDown = document.getElementById("btn-ctrl-down");
        const btnLeft = document.getElementById("btn-ctrl-left");
        const btnRight = document.getElementById("btn-ctrl-right");
        const btnShoot = document.getElementById("btn-action-shoot");
        const btnPause = document.getElementById("btn-action-pause");

        // Direction actions
        if (btnUp) {
            btnUp.addEventListener("click", () => handleDirectionInput("up"));
        }
        if (btnDown) {
            btnDown.addEventListener("click", () => handleDirectionInput("down"));
        }
        if (btnLeft) {
            btnLeft.addEventListener("click", () => handleDirectionInput("left"));
        }
        if (btnRight) {
            btnRight.addEventListener("click", () => handleDirectionInput("right"));
        }

        // Action Action Pause/Shoot buttons
        if (btnShoot) {
            btnShoot.addEventListener("click", () => {
                if (activeGame === "shooter") {
                    fireLaser();
                }
            });
        }

        if (btnPause) {
            btnPause.addEventListener("click", () => {
                if (activeGame === "snake") {
                    stopSnakeGame();
                } else if (activeGame === "shooter") {
                    stopShooterGame();
                }
            });
        }

        // Keyboard arrows & WASD support
        window.addEventListener("keydown", (e) => {
            switch(e.key) {
                case "ArrowUp":
                case "w":
                case "W":
                    handleDirectionInput("up");
                    break;
                case "ArrowDown":
                case "s":
                case "S":
                    handleDirectionInput("down");
                    break;
                case "ArrowLeft":
                case "a":
                case "A":
                    handleDirectionInput("left");
                    break;
                case "ArrowRight":
                case "d":
                case "D":
                    handleDirectionInput("right");
                    break;
                case " ": // Spacebar
                    if (activeGame === "shooter") {
                        e.preventDefault(); // Stop page scrolling
                        fireLaser();
                    }
                    break;
            }
        });
    }

    function handleDirectionInput(direction) {
        if (gamePaused) return;
        if (activeGame === "snake" && snakeRunning) {
            if (direction === "up" && dy === 0) { dx = 0; dy = -gridScale; }
            if (direction === "down" && dy === 0) { dx = 0; dy = gridScale; }
            if (direction === "left" && dx === 0) { dx = -gridScale; dy = 0; }
            if (direction === "right" && dx === 0) { dx = gridScale; dy = 0; }
        } else if (activeGame === "shooter" && shooterRunning) {
            if (direction === "left" && playerX > 0) playerX -= 25;
            if (direction === "right" && playerX < shooterCanvas.width - playerWidth) playerX += 25;
        } else if (activeGame === "fighter" && fighterRunning) {
            if (direction === "left") fighterPlayer.x = Math.max(0, fighterPlayer.x - 20);
            if (direction === "right") fighterPlayer.x = Math.min(fighterCanvas.width - fighterPlayer.w, fighterPlayer.x + 20);
            if (direction === "up" && !fighterPlayer.isJumping) {
                fighterPlayer.vy = -12;
                fighterPlayer.isJumping = true;
                playBeep(450, "sine", 0.08);
            }
        } else if (activeGame === "breaker" && breakerRunning) {
            if (direction === "left" && paddleX > 0) paddleX -= 30;
            if (direction === "right" && paddleX < breakerCanvas.width - paddleWidth) paddleX += 30;
        } else if (activeGame === "tetris" && tetrisRunning) {
            if (direction === "left") moveTetrisBlock(-1);
            if (direction === "right") moveTetrisBlock(1);
            if (direction === "up") rotateTetrisBlock();
            if (direction === "down") dropTetrisBlock();
        } else if (activeGame === "flappy" && flappyRunning) {
            if (direction === "up") {
                flappyVelocity = -6.5;
                playBeep(580, "sine", 0.05);
            }
}
    }

    // ==========================================
    // GAME 4: CYBER LUDO ENGINE (STANDARD RULES)
    // ==========================================
    const ludoCanvas = document.getElementById("ludo-canvas");
    const ludoCtx = ludoCanvas ? ludoCanvas.getContext("2d") : null;
    const ludoSetupScreen = document.getElementById("ludo-setup-screen");
    const btnLudoStartMatch = document.getElementById("btn-ludo-start-match");
    const btnLudoRoll = document.getElementById("btn-ludo-roll");
    const ludoDieVal = document.getElementById("ludo-die-val");
    const ludoTurnIndicator = document.getElementById("ludo-turn-indicator");

    const ludoValRed = document.getElementById("ludo-val-red");
    const ludoValGreen = document.getElementById("ludo-val-green");
    const ludoValYellow = document.getElementById("ludo-val-yellow");
    const ludoValBlue = document.getElementById("ludo-val-blue");

    let ludoRunning = false;
    let ludoDieNumber = 1;
    let consecutiveSixes = 0;
    let activePlayerIdx = 0; // 0: Red, 1: Green, 2: Yellow, 3: Blue
    let ludoMode = "4p"; // 2p, 3p, 4p, 2v2
    let canPlayerRoll = false;

    // Standard 52 clockwise outer track cells (starts from Red exit [1, 6])
    const ludoGlobalLoop = [
        {x: 1, y: 6}, {x: 2, y: 6}, {x: 3, y: 6}, {x: 4, y: 6}, {x: 5, y: 6},
        {x: 6, y: 5}, {x: 6, y: 4}, {x: 6, y: 3}, {x: 6, y: 2}, {x: 6, y: 1}, {x: 6, y: 0},
        {x: 7, y: 0},
        {x: 8, y: 0}, {x: 8, y: 1}, {x: 8, y: 2}, {x: 8, y: 3}, {x: 8, y: 4}, {x: 8, y: 5},
        {x: 9, y: 6}, {x: 10, y: 6}, {x: 11, y: 6}, {x: 12, y: 6}, {x: 13, y: 6}, {x: 14, y: 6},
        {x: 14, y: 7},
        {x: 14, y: 8}, {x: 13, y: 8}, {x: 12, y: 8}, {x: 11, y: 8}, {x: 10, y: 8}, {x: 9, y: 8},
        {x: 8, y: 9}, {x: 8, y: 10}, {x: 8, y: 11}, {x: 8, y: 12}, {x: 8, y: 13}, {x: 8, y: 14},
        {x: 7, y: 14},
        {x: 6, y: 14}, {x: 6, y: 13}, {x: 6, y: 12}, {x: 6, y: 11}, {x: 6, y: 10}, {x: 6, y: 9},
        {x: 5, y: 8}, {x: 4, y: 8}, {x: 3, y: 8}, {x: 2, y: 8}, {x: 1, y: 8}, {x: 0, y: 8},
        {x: 0, y: 7},
        {x: 0, y: 6}
    ];

    // Star safe zone cells
    const ludoSafeZones = [
        {x: 1, y: 6}, {x: 8, y: 1}, {x: 13, y: 8}, {x: 6, y: 13}, // Exit cells
        {x: 6, y: 2}, {x: 12, y: 6}, {x: 8, y: 12}, {x: 2, y: 8}  // Star markings
    ];

    // Static paths structures. Each color path is 58 tiles:
    // - Index 0: inside starting base yard
    // - Index 1..51: on the 52 global loop spaces
    // - Index 52..56: 5 home column spaces
    // - Index 57: center Home area
    let playerPaths = { red: [], green: [], yellow: [], blue: [] };

    function buildPaths() {
        // RED path exits at loop index 0, ends at loop index 50, then Red Home Column (row 7)
        playerPaths.red = [];
        for (let i = 0; i < 51; i++) playerPaths.red.push(ludoGlobalLoop[i]);
        playerPaths.red.push({x: 1, y: 7}, {x: 2, y: 7}, {x: 3, y: 7}, {x: 4, y: 7}, {x: 5, y: 7}, {x: 6, y: 7});

        // GREEN path exits at loop index 13, ends at loop index 11, Green Home Column (col 7)
        playerPaths.green = [];
        for (let i = 13; i < 52; i++) playerPaths.green.push(ludoGlobalLoop[i]);
        for (let i = 0; i <= 11; i++) playerPaths.green.push(ludoGlobalLoop[i]);
        playerPaths.green.push({x: 7, y: 1}, {x: 7, y: 2}, {x: 7, y: 3}, {x: 7, y: 4}, {x: 7, y: 5}, {x: 7, y: 6});

        // YELLOW path exits at loop index 26, ends at loop index 24, Yellow Home Column (row 7)
        playerPaths.yellow = [];
        for (let i = 26; i < 52; i++) playerPaths.yellow.push(ludoGlobalLoop[i]);
        for (let i = 0; i <= 24; i++) playerPaths.yellow.push(ludoGlobalLoop[i]);
        playerPaths.yellow.push({x: 13, y: 7}, {x: 12, y: 7}, {x: 11, y: 7}, {x: 10, y: 7}, {x: 9, y: 7}, {x: 8, y: 7});

        // BLUE path exits at loop index 39, ends at loop index 37, Blue Home Column (col 7)
        playerPaths.blue = [];
        for (let i = 39; i < 52; i++) playerPaths.blue.push(ludoGlobalLoop[i]);
        for (let i = 0; i <= 37; i++) playerPaths.blue.push(ludoGlobalLoop[i]);
        playerPaths.blue.push({x: 7, y: 13}, {x: 7, y: 12}, {x: 7, y: 11}, {x: 7, y: 10}, {x: 7, y: 9}, {x: 7, y: 8});
    }

    buildPaths();

    // Player instances: Red (0), Green (1), Yellow (2), Blue (3)
    let players = [
        { color: "red", name: "Player 1 (RED)", type: "human", tokens: [], completed: false },
        { color: "green", name: "Player 2 (GREEN)", type: "ai", tokens: [], completed: false },
        { color: "yellow", name: "Player 3 (YELLOW)", type: "ai", tokens: [], completed: false },
        { color: "blue", name: "Player 4 (BLUE)", type: "ai", tokens: [], completed: false }
    ];

    function initLudoGame() {
        if (!ludoCanvas) return;
        drawLudoBoard();

        if (btnLudoStartMatch) {
            btnLudoStartMatch.onclick = startLudoMatch;
        }

        if (btnLudoRoll) {
            btnLudoRoll.onclick = rollLudoDie;
        }

        // Mouse click triggers movement choosing
        ludoCanvas.onclick = handleLudoCanvasClick;
    }

    function startLudoMatch() {
        const setupMode = document.getElementById("ludo-setup-mode").value;
        ludoMode = setupMode;

        // Apply drop configurations
        players[0].type = document.getElementById("ludo-slot-red").value;
        players[1].type = document.getElementById("ludo-slot-green").value;
        players[2].type = document.getElementById("ludo-slot-yellow").value;
        players[3].type = document.getElementById("ludo-slot-blue").value;

        // Mode exclusions
        if (ludoMode === "2p") {
            players[1].type = "inactive"; // Green inactive
            players[3].type = "inactive"; // Blue inactive
        } else if (ludoMode === "3p") {
            players[3].type = "inactive"; // Blue inactive
        }

        // Initialize 4 tokens per player
        players.forEach(p => {
            p.completed = false;
            p.tokens = [];
            if (p.type !== "inactive") {
                for (let i = 0; i < 4; i++) {
                    p.tokens.push({
                        id: i,
                        color: p.color,
                        state: "base",
                        pos: 0 // 0 means inside yard base
                    });
                }
            }
        });

        ludoRunning = true;
        consecutiveSixes = 0;
        // Select starting player index randomly to prevent starting order turn bias
        activePlayerIdx = Math.floor(Math.random() * 4);
        
        if (ludoSetupScreen) ludoSetupScreen.classList.add("hidden");
        if (btnLudoRoll) btnLudoRoll.disabled = false;

        updateHUD();
        drawLudoBoard();
        nextTurnSelector();
    }

    function updateHUD() {
        if (ludoValRed) ludoValRed.textContent = countHomeTokens("red");
        if (ludoValGreen) ludoValGreen.textContent = countHomeTokens("green");
        if (ludoValYellow) ludoValYellow.textContent = countHomeTokens("yellow");
        if (ludoValBlue) ludoValBlue.textContent = countHomeTokens("blue");
    }

    function countHomeTokens(color) {
        const p = players.find(p => p.color === color);
        if (!p || p.type === "inactive") return "-";
        return p.tokens.filter(t => t.state === "home").length;
    }

    function nextTurnSelector() {
        if (!ludoRunning) return;

        // Verify if active player is inactive or completed
        let activePlayer = players[activePlayerIdx];
        if (activePlayer.type === "inactive" || activePlayer.completed) {
            advanceActivePlayerIndex();
            nextTurnSelector();
            return;
        }

        if (ludoTurnIndicator) {
            ludoTurnIndicator.textContent = `${activePlayer.name}'s Turn`;
            ludoTurnIndicator.style.color = getLudoColorHex(activePlayer.color);
        }

        if (activePlayer.type === "human") {
            canPlayerRoll = true;
            if (btnLudoRoll) btnLudoRoll.disabled = false;
        } else {
            // AI moves automatically
            canPlayerRoll = false;
            if (btnLudoRoll) btnLudoRoll.disabled = true;
            setTimeout(executeLudoAiTurn, 1000);
        }
    }

    function advanceActivePlayerIndex() {
        activePlayerIdx = (activePlayerIdx + 1) % 4;
        consecutiveSixes = 0;
    }

    function rollLudoDie() {
        if (!ludoRunning || !canPlayerRoll || gamePaused) return;
        canPlayerRoll = false;
        if (btnLudoRoll) btnLudoRoll.disabled = true;

        let rollTicks = 0;
        const rollInterval = setInterval(() => {
            let tempRoll = Math.floor(Math.random() * 6) + 1;
            if (ludoDieVal) ludoDieVal.textContent = tempRoll;
            playBeep(450 + tempRoll * 30, "sine", 0.02);
            rollTicks++;
            
            if (rollTicks >= 8) {
                clearInterval(rollInterval);
                ludoDieNumber = Math.floor(Math.random() * 6) + 1;
                if (ludoDieVal) ludoDieVal.textContent = ludoDieNumber;
                playBeep(450, "sine", 0.08);
                processRollResult();
            }
        }, 50);
    }

    function processRollResult() {
        let activePlayer = players[activePlayerIdx];

        if (ludoDieNumber === 6) {
            consecutiveSixes++;
            if (consecutiveSixes === 3) {
                // Forfeit turn immediately on three 6s
                playBeep(180, "sawtooth", 0.3);
                if (ludoTurnIndicator) ludoTurnIndicator.textContent = "Three 6s! Turn Forfeited.";
                setTimeout(() => {
                    advanceActivePlayerIndex();
                    nextTurnSelector();
                }, 1200);
                return;
            }
        } else {
            consecutiveSixes = 0;
        }

        // Find which tokens are eligible to move
        let movableTokens = getMovableTokens(activePlayer, ludoDieNumber);

        if (movableTokens.length === 0) {
            // No moves possible -> Skip turn
            setTimeout(() => {
                advanceActivePlayerIndex();
                nextTurnSelector();
            }, 1000);
        } else if (movableTokens.length === 1 && activePlayer.type === "human") {
            // Auto move if only 1 choice is available
            executeTokenMove(movableTokens[0], ludoDieNumber);
        } else if (activePlayer.type === "human") {
            // Highlight options on canvas and wait for click selection
            drawLudoBoard(movableTokens);
        }
    }

    function getMovableTokens(player, dieVal) {
        let movable = [];
        player.tokens.forEach(t => {
            if (t.state === "home") return;

            if (t.state === "base") {
                if (dieVal === 6) movable.push(t);
            } else {
                // check if roll overshoots Home (index 57)
                if (t.pos + dieVal <= 57) {
                    movable.push(t);
                }
            }
        });
        return movable;
    }

    function executeTokenMove(token, rollValue) {
        let activePlayer = players[activePlayerIdx];
        let gotBonusRoll = (rollValue === 6);

        if (token.state === "base" && rollValue === 6) {
            token.state = "track";
            token.pos = 1; // start space
            playBeep(520, "triangle", 0.1);
        } else {
            // Step-by-step movement blip simulation
            token.pos += rollValue;
            playBeep(600, "sine", 0.05);

            if (token.pos === 57) {
                token.state = "home";
                gotBonusRoll = true; // Reached Home grants extra bonus roll
                playBeep(880, "sine", 0.3);
            } else if (token.pos > 51) {
                token.state = "home_path";
            }
        }

        // Capture check
        if (token.state === "track") {
            let captured = checkCapture(token);
            if (captured) {
                gotBonusRoll = true; // Capture awards extra bonus roll
            }
        }

        // Verify victory completion
        checkPlayerCompletion(activePlayer);
        updateHUD();
        drawLudoBoard();

        if (checkMatchOver()) {
            return;
        }

        setTimeout(() => {
            if (gotBonusRoll) {
                // Grant extra roll
                if (activePlayer.type === "human") {
                    canPlayerRoll = true;
                    if (btnLudoRoll) btnLudoRoll.disabled = false;
                } else {
                    setTimeout(executeLudoAiTurn, 1000);
                }
            } else {
                advanceActivePlayerIndex();
                nextTurnSelector();
            }
        }, 800);
    }

    function checkCapture(token) {
        let activePlayer = players[activePlayerIdx];
        let tokenPosCoords = getLudoTokenCoords(token);
        let captureHappened = false;

        // Check if landing position is in a Safe Zone
        let isSafe = ludoSafeZones.some(s => s.x === tokenPosCoords.x && s.y === tokenPosCoords.y);
        if (isSafe) return false;

        players.forEach(p => {
            if (p.color === activePlayer.color || p.type === "inactive") return;

            // Friendly fire off in 2v2 Mode
            if (ludoMode === "2v2") {
                if ((activePlayer.color === "red" && p.color === "yellow") ||
                    (activePlayer.color === "yellow" && p.color === "red") ||
                    (activePlayer.color === "green" && p.color === "blue") ||
                    (activePlayer.color === "blue" && p.color === "green")) {
                    return; // teammates do not capture each other
                }
            }

            p.tokens.forEach(otherToken => {
                if (otherToken.state !== "track") return;
                let otherCoords = getLudoTokenCoords(otherToken);

                if (otherCoords.x === tokenPosCoords.x && otherCoords.y === tokenPosCoords.y) {
                    // Capture! Send other back to base
                    otherToken.state = "base";
                    otherToken.pos = 0;
                    captureHappened = true;
                    playBeep(180, "sawtooth", 0.35);
                }
            });
        });

        return captureHappened;
    }

    function checkPlayerCompletion(player) {
        let allHome = player.tokens.every(t => t.state === "home");
        if (allHome) {
            player.completed = true;
            playBeep(660, "sine", 0.4);
        }
    }

    function checkMatchOver() {
        if (ludoMode === "2v2") {
            // Team 1: Red & Yellow, Team 2: Green & Blue
            let t1Complete = players[0].completed && players[2].completed;
            let t2Complete = players[1].completed && players[3].completed;

            if (t1Complete) {
                endLudoGame("Team 1 Wins!");
                return true;
            }
            if (t2Complete) {
                endLudoGame("Team 2 Wins!");
                return true;
            }
        } else {
            // Count active players completed
            let activePlayersCount = players.filter(p => p.type !== "inactive").length;
            let completedPlayersCount = players.filter(p => p.type !== "inactive" && p.completed).length;

            if (completedPlayersCount >= activePlayersCount - 1) {
                // Match ends when only 1 player remains active
                let winner = players.find(p => p.type !== "inactive" && p.completed);
                endLudoGame(`${winner.name} Wins!`);
                return true;
            }
        }
        return false;
    }

    function executeLudoAiTurn() {
        if (!ludoRunning || gamePaused) return;

        let rollTicks = 0;
        const rollInterval = setInterval(() => {
            let tempRoll = Math.floor(Math.random() * 6) + 1;
            if (ludoDieVal) ludoDieVal.textContent = tempRoll;
            playBeep(350 + tempRoll * 30, "sine", 0.02);
            rollTicks++;
            
            if (rollTicks >= 8) {
                clearInterval(rollInterval);
                ludoDieNumber = Math.floor(Math.random() * 6) + 1;
                if (ludoDieVal) ludoDieVal.textContent = ludoDieNumber;
                playBeep(350, "sine", 0.08);

                setTimeout(() => {
                    let activePlayer = players[activePlayerIdx];
                    
                    if (ludoDieNumber === 6) {
                        consecutiveSixes++;
                        if (consecutiveSixes === 3) {
                            playBeep(180, "sawtooth", 0.3);
                            advanceActivePlayerIndex();
                            nextTurnSelector();
                            return;
                        }
                    } else {
                        consecutiveSixes = 0;
                    }

                    let movable = getMovableTokens(activePlayer, ludoDieNumber);

                    if (movable.length === 0) {
                        advanceActivePlayerIndex();
                        nextTurnSelector();
                    } else {
                        let chosenToken = chooseLudoAiMove(movable, ludoDieNumber);
                        executeTokenMove(chosenToken, ludoDieNumber);
                    }
                }, 400);
            }
        }, 50);
    }

    function chooseLudoAiMove(movableTokens, dieVal) {
        // Completely random choice among movable tokens
        const randIdx = Math.floor(Math.random() * movableTokens.length);
        return movableTokens[randIdx];
    }

    function testIfCellCaptures(coords, attackerColor) {
        let wouldCapture = false;
        players.forEach(p => {
            if (p.color === attackerColor || p.type === "inactive") return;
            p.tokens.forEach(ot => {
                if (ot.state !== "track") return;
                let otCoords = getLudoTokenCoords(ot);
                if (otCoords.x === coords.x && otCoords.y === coords.y) {
                    wouldCapture = true;
                }
            });
        });
        return wouldCapture;
    }

    function handleLudoCanvasClick(e) {
        if (!ludoRunning || players[activePlayerIdx].type !== "human" || gamePaused) return;

        const rect = ludoCanvas.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        const gridCount = 15;
        const cellSize = ludoCanvas.width / gridCount;

        const clickedCol = Math.floor(clickX / cellSize);
        const clickedRow = Math.floor(clickY / cellSize);

        // Find if user clicked on any of their movable tokens
        let activePlayer = players[activePlayerIdx];
        let movable = getMovableTokens(activePlayer, ludoDieNumber);

        let clickedToken = null;

        movable.forEach(t => {
            let coords = getLudoTokenCoords(t);
            if (coords.x === clickedCol && coords.y === clickedRow) {
                clickedToken = t;
            }
        });

        if (clickedToken) {
            executeTokenMove(clickedToken, ludoDieNumber);
        }
    }

    function getLudoTokenCoords(token) {
        // Base coordinate placement slots inside base quadrants (exact cell indices 0..14)
        const baseOffsets = {
            red: { x: 0, y: 0 },
            green: { x: 9, y: 0 },
            blue: { x: 0, y: 9 },
            yellow: { x: 9, y: 9 }
        };

        if (token.state === "base") {
            let offset = baseOffsets[token.color];
            const slotOffsets = [
                { x: 2, y: 2 },
                { x: 3, y: 2 },
                { x: 2, y: 3 },
                { x: 3, y: 3 }
            ];
            let s = slotOffsets[token.id];
            return { x: offset.x + s.x, y: offset.y + s.y };
        } else {
            let path = playerPaths[token.color];
            return path[Math.min(token.pos - 1, path.length - 1)];
        }
    }

    function getLudoColorHex(color) {
        switch (color) {
            case "red": return "#d92b2b";
            case "green": return "#2bd95d";
            case "yellow": return "#d9c42b";
            case "blue": return "#2b5dd9";
            default: return "#ffffff";
        }
    }

    function drawLudoBoard(highlightTokens = []) {
        ludoCtx.fillStyle = "#05060b";
        ludoCtx.fillRect(0, 0, ludoCanvas.width, ludoCanvas.height);

        const gridCount = 15;
        const cellSize = ludoCanvas.width / gridCount;

        const colorRed = "#d92b2b";
        const colorGreen = "#2bd95d";
        const colorYellow = "#d9c42b";
        const colorBlue = "#2b5dd9";
        const colorWhite = "#ffffff";

        // 1. Yards
        drawYard(0, 0, colorRed);
        drawYard(9 * cellSize, 0, colorGreen);
        drawYard(0, 9 * cellSize, colorBlue);
        drawYard(9 * cellSize, 9 * cellSize, colorYellow);

        function drawYard(x, y, mainColor) {
            ludoCtx.fillStyle = mainColor;
            ludoCtx.fillRect(x, y, 6 * cellSize, 6 * cellSize);
            ludoCtx.fillStyle = colorWhite;
            ludoCtx.fillRect(x + cellSize, y + cellSize, 4 * cellSize, 4 * cellSize);
            
            // Draw four token holders circles inside base matching exact cell slots (2,2), (3,2), (2,3), (3,3)
            ludoCtx.fillStyle = "rgba(0,0,0,0.06)";
            drawCircle(x + 2 * cellSize + cellSize / 2, y + 2 * cellSize + cellSize / 2, cellSize * 0.42);
            drawCircle(x + 3 * cellSize + cellSize / 2, y + 2 * cellSize + cellSize / 2, cellSize * 0.42);
            drawCircle(x + 2 * cellSize + cellSize / 2, y + 3 * cellSize + cellSize / 2, cellSize * 0.42);
            drawCircle(x + 3 * cellSize + cellSize / 2, y + 3 * cellSize + cellSize / 2, cellSize * 0.42);
        }

        // Helper Circle
        function drawCircle(cx, cy, r) {
            ludoCtx.beginPath();
            ludoCtx.arc(cx, cy, r, 0, Math.PI * 2);
            ludoCtx.fill();
        }

        // 2. Home Triangles
        const cStart = 6 * cellSize;
        const cEnd = 9 * cellSize;
        const cMid = 7.5 * cellSize;

        // Red
        ludoCtx.fillStyle = colorRed;
        ludoCtx.beginPath(); ludoCtx.moveTo(cStart, cStart); ludoCtx.lineTo(cStart, cEnd); ludoCtx.lineTo(cMid, cMid); ludoCtx.closePath(); ludoCtx.fill();
        // Green
        ludoCtx.fillStyle = colorGreen;
        ludoCtx.beginPath(); ludoCtx.moveTo(cStart, cStart); ludoCtx.lineTo(cEnd, cStart); ludoCtx.lineTo(cMid, cMid); ludoCtx.closePath(); ludoCtx.fill();
        // Yellow
        ludoCtx.fillStyle = colorYellow;
        ludoCtx.beginPath(); ludoCtx.moveTo(cEnd, cStart); ludoCtx.lineTo(cEnd, cEnd); ludoCtx.lineTo(cMid, cMid); ludoCtx.closePath(); ludoCtx.fill();
        // Blue
        ludoCtx.fillStyle = colorBlue;
        ludoCtx.beginPath(); ludoCtx.moveTo(cStart, cEnd); ludoCtx.lineTo(cEnd, cEnd); ludoCtx.lineTo(cMid, cMid); ludoCtx.closePath(); ludoCtx.fill();

        // 3. Grid Cross Track
        ludoCtx.strokeStyle = "rgba(255, 255, 255, 0.15)";
        ludoCtx.lineWidth = 1;

        for (let row = 0; row < gridCount; row++) {
            for (let col = 0; col < gridCount; col++) {
                if (row < 6 && col < 6) continue;
                if (row < 6 && col > 8) continue;
                if (row > 8 && col < 6) continue;
                if (row > 8 && col > 8) continue;
                if (row >= 6 && row <= 8 && col >= 6 && col <= 8) continue;

                let x = col * cellSize;
                let y = row * cellSize;

                // Color path cells
                if (row === 7 && col >= 1 && col <= 5) {
                    ludoCtx.fillStyle = colorRed;
                } else if (col === 7 && row >= 1 && row <= 5) {
                    ludoCtx.fillStyle = colorGreen;
                } else if (row === 7 && col >= 9 && col <= 13) {
                    ludoCtx.fillStyle = colorYellow;
                } else if (col === 7 && row >= 9 && row <= 13) {
                    ludoCtx.fillStyle = colorBlue;
                }
                // Starts
                else if (row === 6 && col === 1) {
                    ludoCtx.fillStyle = colorRed;
                } else if (row === 1 && col === 8) {
                    ludoCtx.fillStyle = colorGreen;
                } else if (row === 8 && col === 13) {
                    ludoCtx.fillStyle = colorYellow;
                } else if (row === 13 && col === 6) {
                    ludoCtx.fillStyle = colorBlue;
                } else {
                    ludoCtx.fillStyle = "rgba(255, 255, 255, 0.05)";
                }

                ludoCtx.fillRect(x, y, cellSize, cellSize);
                ludoCtx.strokeRect(x, y, cellSize, cellSize);
            }
        }

        // Draw Star icons inside Safe Zones
        ludoSafeZones.forEach(s => {
            let sx = s.x * cellSize + cellSize / 2;
            let sy = s.y * cellSize + cellSize / 2;
            ludoCtx.fillStyle = "rgba(255, 255, 255, 0.4)";
            ludoCtx.font = "14px Arial";
            ludoCtx.textAlign = "center";
            ludoCtx.fillText("★", sx, sy + 5);
        });

        // 4. Draw Tokens (grouped offset clustering)
        // Group tokens by coordinate cells to avoid overlap
        let tokenClusters = {};

        players.forEach(p => {
            if (p.type === "inactive") return;
            p.tokens.forEach(t => {
                let coords = getLudoTokenCoords(t);
                let key = `${coords.x}_${coords.y}`;
                if (!tokenClusters[key]) tokenClusters[key] = [];
                tokenClusters[key].push(t);
            });
        });

        for (let key in tokenClusters) {
            let cluster = tokenClusters[key];
            let part = key.split("_");
            let cellCol = parseFloat(part[0]);
            let cellRow = parseFloat(part[1]);

            let cx = cellCol * cellSize + cellSize / 2;
            let cy = cellRow * cellSize + cellSize / 2;

            cluster.forEach((t, index) => {
                let offset = { dx: 0, dy: 0 };
                // Offset calculation based on cluster size
                if (cluster.length > 1) {
                    const angles = [0, Math.PI / 2, Math.PI, Math.PI * 1.5];
                    const radius = cellSize * 0.22;
                    offset.dx = Math.cos(angles[index % 4]) * radius;
                    offset.dy = Math.sin(angles[index % 4]) * radius;
                }

                let tx = cx + offset.dx;
                let ty = cy + offset.dy;
                let tRadius = cluster.length > 1 ? cellSize * 0.22 : cellSize * 0.38;

                let isHighlighted = highlightTokens.some(ht => ht.color === t.color && ht.id === t.id);

                ludoCtx.fillStyle = getLudoColorHex(t.color);
                ludoCtx.shadowColor = getLudoColorHex(t.color);
                ludoCtx.shadowBlur = isHighlighted ? 15 : 0;

                ludoCtx.beginPath();
                ludoCtx.arc(tx, ty, tRadius, 0, Math.PI * 2);
                ludoCtx.fill();

                // Token inner highlight circle
                ludoCtx.fillStyle = colorWhite;
                ludoCtx.beginPath();
                ludoCtx.arc(tx, ty, tRadius * 0.4, 0, Math.PI * 2);
                ludoCtx.fill();
            });
        }

        ludoCtx.shadowBlur = 0;
    }

    function endLudoGame(winnerMessage) {
        ludoRunning = false;
        playBeep(winnerMessage.includes("Team 1") || winnerMessage.includes("Player 1") ? 660 : 180, "sine", 0.4);
        if (ludoSetupScreen) {
            ludoSetupScreen.classList.remove("hidden");
            ludoSetupScreen.querySelector("h3").textContent = winnerMessage;
            ludoSetupScreen.querySelector("p").textContent = "Configure another match below.";
            ludoSetupScreen.querySelector("button").textContent = "Play Again";
        }
    }

    function stopLudoGame() {
        ludoRunning = false;
        if (ludoSetupScreen) {
            ludoSetupScreen.classList.remove("hidden");
            ludoSetupScreen.querySelector("h3").textContent = "LUDO MATCHMAKER";
            ludoSetupScreen.querySelector("button").textContent = "START MATCH";
        }
    }



    // ==========================================
    // GAME 5: NEON FIGHTER ENGINE (1v1 ACTION)
    // ==========================================
    const fighterCanvas = document.getElementById("fighter-canvas");
    const fighterCtx = fighterCanvas ? fighterCanvas.getContext("2d") : null;
    const fighterStartScreen = document.getElementById("fighter-start-screen");
    const btnStartFighter = document.getElementById("btn-start-fighter");
    const playerHealthBar = document.getElementById("fighter-health-player");
    const aiHealthBar = document.getElementById("fighter-health-ai");

    let fighterRunning = false;
    let fighterInterval = null;

    let fighterPlayer = { x: 50, y: 300, w: 25, h: 50, vx: 0, vy: 0, health: 100, isJumping: false, isAttacking: false };
    let fighterAi = { x: 300, y: 300, w: 25, h: 50, vx: 0, vy: 0, health: 100, isJumping: false, isAttacking: false, attackCooldown: 0 };
    const gravity = 0.5;

    function initFighterGame() {
        if (!fighterCanvas) return;
        drawFighterPlaceholder();
        btnStartFighter.onclick = startFighterGame;
    }

    function drawFighterPlaceholder() {
        fighterCtx.fillStyle = "#020308";
        fighterCtx.fillRect(0, 0, fighterCanvas.width, fighterCanvas.height);
    }

    function startFighterGame() {
        fighterRunning = true;
        if (fighterStartScreen) fighterStartScreen.classList.add("hidden");
        fighterPlayer.health = 100;
        fighterAi.health = 100;
        fighterPlayer.x = 60;
        fighterAi.x = 310;
        updateFighterHealthBars();

        playBeep(440, "sawtooth", 0.2);

        clearInterval(fighterInterval);
        fighterInterval = setInterval(fighterGameTick, 20);
    }

    function fighterGameTick() {
        if (gamePaused) return;
        // 1. Physics (Player)
        fighterPlayer.y += fighterPlayer.vy;
        fighterPlayer.vy += gravity;
        if (fighterPlayer.y >= 300) {
            fighterPlayer.y = 300;
            fighterPlayer.vy = 0;
            fighterPlayer.isJumping = false;
        }

        // 2. Physics (AI)
        fighterAi.y += fighterAi.vy;
        fighterAi.vy += gravity;
        if (fighterAi.y >= 300) {
            fighterAi.y = 300;
            fighterAi.vy = 0;
            fighterAi.isJumping = false;
        }

        // Difficulty adjustments
        let aiSpeed = 2;
        let aiCooldown = 50;
        let aiDamage = 12;

        if (gameDifficulty === "easy") {
            aiSpeed = 1.2;
            aiCooldown = 75;
            aiDamage = 6;
        } else if (gameDifficulty === "hard") {
            aiSpeed = 3.0;
            aiCooldown = 30;
            aiDamage = 18;
        }

        // AI follow behavior
        if (fighterAi.x > fighterPlayer.x + 40) {
            fighterAi.x -= aiSpeed;
        } else if (fighterAi.x < fighterPlayer.x - 40) {
            fighterAi.x += aiSpeed;
        }

        // AI Attacks
        fighterAi.attackCooldown--;
        if (Math.abs(fighterAi.x - fighterPlayer.x) < 55 && fighterAi.attackCooldown <= 0) {
            fighterAi.isAttacking = true;
            fighterAi.attackCooldown = aiCooldown;
            
            // Check Hit (Player gets hit)
            if (!fighterPlayer.isJumping) {
                fighterPlayer.health = Math.max(0, fighterPlayer.health - aiDamage);
                updateFighterHealthBars();
                playBeep(220, "sawtooth", 0.08);
            }
            setTimeout(() => { fighterAi.isAttacking = false; }, 150);
        }

        // Check Win/Loss conditions
        if (fighterPlayer.health <= 0) {
            endFighterGame("AI WINS!");
            return;
        }
        if (fighterAi.health <= 0) {
            endFighterGame("YOU WIN!");
            return;
        }

        drawFighterArena();
    }

    function updateFighterHealthBars() {
        if (playerHealthBar) playerHealthBar.style.width = fighterPlayer.health + "%";
        if (aiHealthBar) aiHealthBar.style.width = fighterAi.health + "%";
    }

    function drawFighterArena() {
        fighterCtx.fillStyle = "#05060b";
        fighterCtx.fillRect(0, 0, fighterCanvas.width, fighterCanvas.height);

        const orangeColor = getThemeColor("--accent-orange", "#ff7b00");
        const blueColor = getThemeColor("--accent-blue", "#00d2ff");

        // Ground arena line
        fighterCtx.strokeStyle = "rgba(255,255,255,0.1)";
        fighterCtx.lineWidth = 4;
        fighterCtx.beginPath();
        fighterCtx.moveTo(0, 350);
        fighterCtx.lineTo(fighterCanvas.width, 350);
        fighterCtx.stroke();

        // Draw Player Fighter
        fighterCtx.fillStyle = orangeColor;
        fighterCtx.shadowColor = orangeColor;
        fighterCtx.shadowBlur = 10;
        fighterCtx.fillRect(fighterPlayer.x, fighterPlayer.y, fighterPlayer.w, fighterPlayer.h);

        // Attack arm (Punch)
        if (fighterPlayer.isAttacking) {
            fighterCtx.fillStyle = "#ffffff";
            fighterCtx.fillRect(fighterPlayer.x + fighterPlayer.w, fighterPlayer.y + 15, 18, 8);
        }

        // Draw AI Fighter
        fighterCtx.fillStyle = blueColor;
        fighterCtx.shadowColor = blueColor;
        fighterCtx.shadowBlur = 10;
        fighterCtx.fillRect(fighterAi.x, fighterAi.y, fighterAi.w, fighterAi.h);

        // Attack arm
        if (fighterAi.isAttacking) {
            fighterCtx.fillStyle = "#ffffff";
            fighterCtx.fillRect(fighterAi.x - 18, fighterAi.y + 15, 18, 8);
        }

        fighterCtx.shadowBlur = 0;
        fighterCtx.lineWidth = 1;
    }

    function triggerFighterAttack() {
        if (!fighterRunning || fighterPlayer.isAttacking) return;
        fighterPlayer.isAttacking = true;
        playBeep(720, "sine", 0.05);

        // Check Hit on AI opponent
        if (Math.abs(fighterPlayer.x + fighterPlayer.w - fighterAi.x) < 25 &&
            Math.abs(fighterPlayer.y - fighterAi.y) < 50) {
            let playerDmg = 15;
            if (gameDifficulty === "easy") playerDmg = 22;
            if (gameDifficulty === "hard") playerDmg = 8;
            fighterAi.health = Math.max(0, fighterAi.health - playerDmg);
            updateFighterHealthBars();
            playBeep(880, "sawtooth", 0.08);
        }

        setTimeout(() => {
            fighterPlayer.isAttacking = false;
        }, 150);
    }

    function endFighterGame(resultMessage) {
        fighterRunning = false;
        clearInterval(fighterInterval);
        playBeep(resultMessage.includes("YOU") ? 880 : 150, "sine", 0.35);
        if (fighterStartScreen) {
            fighterStartScreen.classList.remove("hidden");
            fighterStartScreen.querySelector("h3").textContent = resultMessage;
            fighterStartScreen.querySelector("button").textContent = "Rematch (Play)";
        }
    }

    function stopFighterGame() {
        fighterRunning = false;
        clearInterval(fighterInterval);
        if (fighterStartScreen) {
            fighterStartScreen.classList.remove("hidden");
            fighterStartScreen.querySelector("h3").textContent = "NEON FIGHTER";
            fighterStartScreen.querySelector("button").textContent = "Fight! (Play)";
        }
    }

    // ==========================================
    // GAME 6: SPACE BRICK BREAKER ENGINE
    // ==========================================
    const breakerCanvas = document.getElementById("breaker-canvas");
    const breakerCtx = breakerCanvas ? breakerCanvas.getContext("2d") : null;
    const breakerStartScreen = document.getElementById("breaker-start-screen");
    const btnStartBreaker = document.getElementById("btn-start-breaker");
    const breakerScoreVal = document.getElementById("breaker-score-val");

    let breakerRunning = false;
    let breakerInterval = null;
    let breakerScore = 0;

    let paddleWidth = 70;
    let paddleHeight = 10;
    let paddleX = 165;

    let ballX = 200;
    let ballY = 320;
    let ballSpeedX = 3;
    let ballSpeedY = -3;
    let ballRadius = 6;

    let bricks = [];
    const brickRows = 3;
    const brickCols = 5;
    const brickW = 66;
    const brickH = 15;
    const brickGap = 8;
    const brickOffsetTop = 40;
    const brickOffsetLeft = 20;

    function initBreakerGame() {
        if (!breakerCanvas) return;
        drawBreakerPlaceholder();
        btnStartBreaker.onclick = startBreakerGame;
    }

    function drawBreakerPlaceholder() {
        breakerCtx.fillStyle = "#020308";
        breakerCtx.fillRect(0, 0, breakerCanvas.width, breakerCanvas.height);
    }

    function startBreakerGame() {
        breakerRunning = true;
        if (breakerStartScreen) breakerStartScreen.classList.add("hidden");
        breakerScore = 0;
        if (breakerScoreVal) breakerScoreVal.textContent = breakerScore;

        // Set dimensions based on difficulty
        if (gameDifficulty === "easy") {
            paddleWidth = 95;
            ballSpeedX = 2.5;
            ballSpeedY = -2.5;
        } else if (gameDifficulty === "hard") {
            paddleWidth = 45;
            ballSpeedX = 5.0;
            ballSpeedY = -5.0;
        } else {
            paddleWidth = 70;
            ballSpeedX = 3.5;
            ballSpeedY = -3.5;
        }

        paddleX = (breakerCanvas.width - paddleWidth) / 2;
        ballX = breakerCanvas.width / 2;
        ballY = 320;

        // Populate bricks grid
        bricks = [];
        for (let r = 0; r < brickRows; r++) {
            bricks[r] = [];
            for (let c = 0; c < brickCols; c++) {
                bricks[r][c] = { x: 0, y: 0, status: 1 };
            }
        }

        playBeep(440, "sine", 0.1);

        clearInterval(breakerInterval);
        breakerInterval = setInterval(breakerGameTick, 20);
    }

    function breakerGameTick() {
        if (gamePaused) return;
        // Move Ball
        ballX += ballSpeedX;
        ballY += ballSpeedY;

        // Wall collisions
        if (ballX + ballSpeedX > breakerCanvas.width - ballRadius || ballX + ballSpeedX < ballRadius) {
            ballSpeedX = -ballSpeedX;
            playBeep(330, "sine", 0.04);
        }
        if (ballY + ballSpeedY < ballRadius) {
            ballSpeedY = -ballSpeedY;
            playBeep(330, "sine", 0.04);
        } else if (ballY + ballSpeedY > breakerCanvas.height - ballRadius - paddleHeight - 5) {
            // Paddle hit check
            if (ballX > paddleX && ballX < paddleX + paddleWidth) {
                ballSpeedY = -ballSpeedY;
                playBeep(520, "sine", 0.06);
            } else if (ballY > breakerCanvas.height) {
                endBreakerGame("GAME OVER");
                return;
            }
        }

        // Bricks impact collision check
        let activeBricks = 0;
        for (let r = 0; r < brickRows; r++) {
            for (let c = 0; c < brickCols; c++) {
                let b = bricks[r][c];
                if (b.status === 1) {
                    activeBricks++;
                    let bX = c * (brickW + brickGap) + brickOffsetLeft;
                    let bY = r * (brickH + brickGap) + brickOffsetTop;
                    b.x = bX;
                    b.y = bY;

                    if (ballX > bX && ballX < bX + brickW && ballY > bY && ballY < bY + brickH) {
                        ballSpeedY = -ballSpeedY;
                        b.status = 0;
                        breakerScore += 10;
                        if (breakerScoreVal) breakerScoreVal.textContent = breakerScore;
                        playBeep(660, "triangle", 0.05);
                    }
                }
            }
        }

        if (activeBricks === 0) {
            endBreakerGame("YOU WIN!");
            return;
        }

        drawBreakerBoard();
    }

    function drawBreakerBoard() {
        breakerCtx.fillStyle = "#05060b";
        breakerCtx.fillRect(0, 0, breakerCanvas.width, breakerCanvas.height);

        const orangeColor = getThemeColor("--accent-orange", "#ff7b00");
        const blueColor = getThemeColor("--accent-blue", "#00d2ff");

        // Bricks
        for (let r = 0; r < brickRows; r++) {
            for (let c = 0; c < brickCols; c++) {
                if (bricks[r][c].status === 1) {
                    let bX = bricks[r][c].x;
                    let bY = bricks[r][c].y;
                    breakerCtx.fillStyle = blueColor;
                    breakerCtx.fillRect(bX, bY, brickW, brickH);
                }
            }
        }

        // Paddle
        breakerCtx.fillStyle = orangeColor;
        breakerCtx.fillRect(paddleX, breakerCanvas.height - paddleHeight - 8, paddleWidth, paddleHeight);

        // Ball
        breakerCtx.fillStyle = "#ffffff";
        breakerCtx.beginPath();
        breakerCtx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
        breakerCtx.fill();
    }

    function endBreakerGame(resultMessage) {
        breakerRunning = false;
        clearInterval(breakerInterval);
        playBeep(resultMessage.includes("WIN") ? 880 : 150, "sine", 0.35);
        if (breakerStartScreen) {
            breakerStartScreen.classList.remove("hidden");
            breakerStartScreen.querySelector("h3").textContent = resultMessage;
            breakerStartScreen.querySelector("button").textContent = "Launch Ball Again";
        }
    }

    function stopBreakerGame() {
        breakerRunning = false;
        clearInterval(breakerInterval);
        if (breakerStartScreen) {
            breakerStartScreen.classList.remove("hidden");
            breakerStartScreen.querySelector("h3").textContent = "BRICK BREAKER";
            breakerStartScreen.querySelector("button").textContent = "Launch Ball (Play)";
        }
    }

    // ==========================================
    // GAME 7: COSMIC TETRIS ENGINE
    // ==========================================
    const tetrisCanvas = document.getElementById("tetris-canvas");
    const tetrisCtx = tetrisCanvas ? tetrisCanvas.getContext("2d") : null;
    const tetrisStartScreen = document.getElementById("tetris-start-screen");
    const btnStartTetris = document.getElementById("btn-start-tetris");
    const tetrisScoreVal = document.getElementById("tetris-score-val");

    let tetrisRunning = false;
    let tetrisInterval = null;
    let tetrisScore = 0;

    const tetGridCols = 10;
    const tetGridRows = 16;
    const tetScale = 25; // cell dimensions
    let tetrisMatrix = [];

    // Simple Tetromino shapes definition
    const tetrominos = [
        [[1, 1, 1, 1]], // I
        [[1, 1, 1], [0, 1, 0]], // T
        [[1, 1], [1, 1]], // O
        [[1, 1, 0], [0, 1, 1]]  // Z
    ];

    let currentBlock = null;
    let blockX = 3;
    let blockY = 0;

    function initTetrisGame() {
        if (!tetrisCanvas) return;
        drawTetrisPlaceholder();
        btnStartTetris.onclick = startTetrisGame;
    }

    function drawTetrisPlaceholder() {
        tetrisCtx.fillStyle = "#020308";
        tetrisCtx.fillRect(0, 0, tetrisCanvas.width, tetrisCanvas.height);
    }

    function startTetrisGame() {
        tetrisRunning = true;
        if (tetrisStartScreen) tetrisStartScreen.classList.add("hidden");
        tetrisScore = 0;
        if (tetrisScoreVal) tetrisScoreVal.textContent = tetrisScore;

        // Clear Matrix board grid
        tetrisMatrix = Array.from({ length: tetGridRows }, () => Array(tetGridCols).fill(0));
        spawnTetrisBlock();

        playBeep(440, "sine", 0.12);

        clearInterval(tetrisInterval);
        let fallSpeed = 800;
        if (gameDifficulty === "easy") fallSpeed = 1200;
        if (gameDifficulty === "hard") fallSpeed = 450;
        tetrisInterval = setInterval(tetrisGameTick, fallSpeed);
    }

    function spawnTetrisBlock() {
        const randIdx = Math.floor(Math.random() * tetrominos.length);
        currentBlock = tetrominos[randIdx];
        blockX = 3;
        blockY = 0;

        // Check instant collision (Game over)
        if (checkTetrisCollision(blockX, blockY, currentBlock)) {
            endTetrisGame();
        }
    }

    function tetrisGameTick() {
        if (!tetrisRunning || gamePaused) return;
        if (!checkTetrisCollision(blockX, blockY + 1, currentBlock)) {
            blockY++;
        } else {
            lockTetrisBlock();
            clearTetrisLines();
            spawnTetrisBlock();
        }
        drawTetrisBoard();
    }

    function checkTetrisCollision(ax, ay, block) {
        for (let r = 0; r < block.length; r++) {
            for (let c = 0; c < block[r].length; c++) {
                if (block[r][c] !== 0) {
                    let nextX = ax + c;
                    let nextY = ay + r;
                    if (nextX < 0 || nextX >= tetGridCols || nextY >= tetGridRows) return true;
                    if (nextY >= 0 && tetrisMatrix[nextY][nextX] !== 0) return true;
                }
            }
        }
        return false;
    }

    function lockTetrisBlock() {
        for (let r = 0; r < currentBlock.length; r++) {
            for (let c = 0; c < currentBlock[r].length; c++) {
                if (currentBlock[r][c] !== 0) {
                    if (blockY + r >= 0) {
                        tetrisMatrix[blockY + r][blockX + c] = 1;
                    }
                }
            }
        }
        playBeep(250, "sine", 0.05);
    }

    function clearTetrisLines() {
        for (let r = tetGridRows - 1; r >= 0; r--) {
            if (tetrisMatrix[r].every(val => val !== 0)) {
                tetrisMatrix.splice(r, 1);
                tetrisMatrix.unshift(Array(tetGridCols).fill(0));
                tetrisScore += 100;
                if (tetrisScoreVal) tetrisScoreVal.textContent = tetrisScore;
                playBeep(660, "sine", 0.15);
                r++; // Recheck row indices shifts
            }
        }
    }

    function moveTetrisBlock(dx) {
        if (!tetrisRunning) return;
        if (!checkTetrisCollision(blockX + dx, blockY, currentBlock)) {
            blockX += dx;
            playBeep(330, "sine", 0.03);
            drawTetrisBoard();
        }
    }

    function dropTetrisBlock() {
        if (!tetrisRunning) return;
        while (!checkTetrisCollision(blockX, blockY + 1, currentBlock)) {
            blockY++;
        }
        playBeep(330, "sine", 0.03);
        drawTetrisBoard();
    }

    function rotateTetrisBlock() {
        if (!tetrisRunning) return;
        // Transpose block rotation matrix
        let rotated = currentBlock[0].map((_, cIdx) => currentBlock.map(row => row[cIdx]).reverse());
        if (!checkTetrisCollision(blockX, blockY, rotated)) {
            currentBlock = rotated;
            playBeep(440, "sine", 0.05);
            drawTetrisBoard();
        }
    }

    function drawTetrisBoard() {
        tetrisCtx.fillStyle = "#05060b";
        tetrisCtx.fillRect(0, 0, tetrisCanvas.width, tetrisCanvas.height);

        const orangeColor = getThemeColor("--accent-orange", "#ff7b00");
        const blueColor = getThemeColor("--accent-blue", "#00d2ff");

        // Locked Matrix Blocks
        for (let r = 0; r < tetGridRows; r++) {
            for (let c = 0; c < tetGridCols; c++) {
                if (tetrisMatrix[r][c] !== 0) {
                    tetrisCtx.fillStyle = blueColor;
                    tetrisCtx.fillRect(c * tetScale, r * tetScale, tetScale - 1, tetScale - 1);
                }
            }
        }

        // Falling block
        if (currentBlock) {
            tetrisCtx.fillStyle = orangeColor;
            for (let r = 0; r < currentBlock.length; r++) {
                for (let c = 0; c < currentBlock[r].length; c++) {
                    if (currentBlock[r][c] !== 0) {
                        tetrisCtx.fillRect((blockX + c) * tetScale, (blockY + r) * tetScale, tetScale - 1, tetScale - 1);
                    }
                }
            }
        }
    }

    function endTetrisGame() {
        tetrisRunning = false;
        clearInterval(tetrisInterval);
        playBeep(150, "sawtooth", 0.4);
        if (tetrisStartScreen) {
            tetrisStartScreen.classList.remove("hidden");
            tetrisStartScreen.querySelector("h3").textContent = "GAME OVER";
            tetrisStartScreen.querySelector("button").textContent = "Play Again";
        }
    }

    function stopTetrisGame() {
        tetrisRunning = false;
        clearInterval(tetrisInterval);
        if (tetrisStartScreen) {
            tetrisStartScreen.classList.remove("hidden");
            tetrisStartScreen.querySelector("h3").textContent = "COSMIC TETRIS";
            tetrisStartScreen.querySelector("button").textContent = "Drop Blocks (Play)";
        }
    }

    // ==========================================
    // GAME 8: FLAPPY ROCKET ENGINE
    // ==========================================
    const flappyCanvas = document.getElementById("flappy-canvas");
    const flappyCtx = flappyCanvas ? flappyCanvas.getContext("2d") : null;
    const flappyStartScreen = document.getElementById("flappy-start-screen");
    const btnStartFlappy = document.getElementById("btn-start-flappy");
    const flappyScoreVal = document.getElementById("flappy-score-val");

    let flappyRunning = false;
    let flappyInterval = null;
    let flappyScore = 0;

    let flappyY = 180;
    let flappyVelocity = 0;
    const flappyGravity = 0.38;
    const flappyX = 60;
    const flappySize = 16;

    let columns = [];
    const columnWidth = 50;
    const columnGap = 120;
    let columnSpawnTimer = 0;

    function initFlappyGame() {
        if (!flappyCanvas) return;
        drawFlappyPlaceholder();
        btnStartFlappy.onclick = startFlappyGame;
    }

    function drawFlappyPlaceholder() {
        flappyCtx.fillStyle = "#020308";
        flappyCtx.fillRect(0, 0, flappyCanvas.width, flappyCanvas.height);
    }

    function startFlappyGame() {
        flappyRunning = true;
        if (flappyStartScreen) flappyStartScreen.classList.add("hidden");
        flappyScore = 0;
        if (flappyScoreVal) flappyScoreVal.textContent = flappyScore;

        flappyY = 150;
        flappyVelocity = 0;
        columns = [];
        columnSpawnTimer = 0;

        playBeep(440, "sine", 0.12);

        clearInterval(flappyInterval);
        flappyInterval = setInterval(flappyGameTick, 20);
    }

    function flappyGameTick() {
        if (gamePaused) return;
        // Apply Gravity
        flappyVelocity += flappyGravity;
        flappyY += flappyVelocity;

        // Ground/ceiling collisions
        if (flappyY > flappyCanvas.height - flappySize || flappyY < 0) {
            endFlappyGame();
            return;
        }

        // Spawn pillars
        columnSpawnTimer++;
        let currentGap = 120;
        if (gameDifficulty === "easy") currentGap = 145;
        if (gameDifficulty === "hard") currentGap = 95;

        if (columnSpawnTimer % 90 === 0) {
            let topHeight = Math.random() * (flappyCanvas.height - currentGap - 60) + 30;
            columns.push({
                x: flappyCanvas.width,
                topH: topHeight,
                gap: currentGap,
                passed: false
            });
        }

        // Move pillars
        columns.forEach((col, idx) => {
            let colSpeed = 2.6;
            if (gameDifficulty === "easy") colSpeed = 2.0;
            if (gameDifficulty === "hard") colSpeed = 3.5;
            col.x -= colSpeed;

            // Check collision with column
            if (flappyX + flappySize > col.x && flappyX < col.x + columnWidth) {
                if (flappyY < col.topH || flappyY + flappySize > col.topH + col.gap) {
                    endFlappyGame();
                    return;
                }
            }

            // Check passed point score
            if (!col.passed && col.x < flappyX) {
                col.passed = true;
                flappyScore++;
                if (flappyScoreVal) flappyScoreVal.textContent = flappyScore;
                playBeep(660, "sine", 0.06);
            }

            // Remove out of bounds
            if (col.x < -columnWidth) {
                columns.splice(idx, 1);
            }
        });

        drawFlappyBoard();
    }

    function drawFlappyBoard() {
        flappyCtx.fillStyle = "#05060b";
        flappyCtx.fillRect(0, 0, flappyCanvas.width, flappyCanvas.height);

        const orangeColor = getThemeColor("--accent-orange", "#ff7b00");
        const blueColor = getThemeColor("--accent-blue", "#00d2ff");

        // Columns
        flappyCtx.fillStyle = blueColor;
        columns.forEach(col => {
            // Top pillar
            flappyCtx.fillRect(col.x, 0, columnWidth, col.topH);
            // Bottom pillar
            flappyCtx.fillRect(col.x, col.topH + col.gap, columnWidth, flappyCanvas.height - (col.topH + col.gap));
        });

        // Player Flappy Rocket
        flappyCtx.fillStyle = orangeColor;
        flappyCtx.shadowColor = orangeColor;
        flappyCtx.shadowBlur = 10;
        flappyCtx.beginPath();
        flappyCtx.moveTo(flappyX, flappyY);
        flappyCtx.lineTo(flappyX + flappySize + 5, flappyY + flappySize/2);
        flappyCtx.lineTo(flappyX, flappyY + flappySize);
        flappyCtx.closePath();
        flappyCtx.fill();

        // Thruster sparks on vertical rise
        if (flappyVelocity < 0) {
            flappyCtx.fillStyle = "#ffffff";
            flappyCtx.fillRect(flappyX - 6, flappyY + flappySize/2 - 2, 6, 4);
        }

        flappyCtx.shadowBlur = 0;
    }

    function endFlappyGame() {
        flappyRunning = false;
        clearInterval(flappyInterval);
        playBeep(180, "sawtooth", 0.4);
        if (flappyStartScreen) {
            flappyStartScreen.classList.remove("hidden");
            flappyStartScreen.querySelector("h3").textContent = "GAME OVER";
            flappyStartScreen.querySelector("button").textContent = "Play Again";
        }
    }

    function stopFlappyGame() {
        flappyRunning = false;
        clearInterval(flappyInterval);
        if (flappyStartScreen) {
            flappyStartScreen.classList.remove("hidden");
            flappyStartScreen.querySelector("h3").textContent = "FLAPPY ROCKET";
            flappyStartScreen.querySelector("button").textContent = "Ignition (Play)";
        }
    }

    // ==========================================
    // Unified Actions binding overrides helper
    // ==========================================
    const originalBindDpadControls = bindDpadControls;
    bindDpadControls = function() {
        originalBindDpadControls();
        const btnShoot = document.getElementById("btn-action-shoot");
        if (btnShoot) {
            btnShoot.addEventListener("click", () => {
                if (activeGame === "fighter") {
                    triggerFighterAttack();
                } else if (activeGame === "flappy") {
                    handleDirectionInput("up");
                }
            });
        }
        window.addEventListener("keydown", (e) => {
            if (e.key === "f" || e.key === "F" || e.key === "Control") {
                if (activeGame === "fighter") triggerFighterAttack();
            }
        });
    };

    // Boot Arcade Manager
    initArcadeHub();

    // ==========================================
    // ARTIFICIAL NEURAL NETWORK (ANN) SIMULATOR
    // ==========================================
    const annCanvas = document.getElementById("ann-canvas");
    const annCtx = annCanvas ? annCanvas.getContext("2d") : null;
    const annTooltip = document.getElementById("ann-tooltip");
    const selectLayers = document.getElementById("ann-layers-count");
    const selectNodes = document.getElementById("ann-nodes-count");
    const selectActivation = document.getElementById("ann-activation");
    
    const valSteps = document.getElementById("ann-steps-val");
    const valLoss = document.getElementById("ann-loss-val");
    const barLoss = document.getElementById("ann-loss-bar");
    
    const btnFeedforward = document.getElementById("btn-ann-feedforward");
    const btnReset = document.getElementById("btn-ann-reset");
    const btnTrain = document.getElementById("btn-ann-train");

    if (annCanvas && annCtx) {
        let layers = []; // Array of layer sizes e.g. [3, 4, 4, 2]
        let nodesPositions = []; // 2D array of {x, y, label, val} for drawing
        let weights = []; // Array of connecting paths {fromNode, toNode, weight, pulseVal}
        let trainingSteps = 0;
        let classificationLoss = 0.6931;
        let isTraining = false;
        let trainInterval = null;
        let pulses = []; // Floating particles {x, y, targetX, targetY, speed, color}

        // Initialize variables
        function initializeANN() {
            const hiddenLayersCount = parseInt(selectLayers.value);
            const nodesPerHidden = parseInt(selectNodes.value);

            // Layer sizes: Input (3), Hidden layers (nodesPerHidden), Output (2)
            layers = [3];
            for (let i = 0; i < hiddenLayersCount; i++) {
                layers.push(nodesPerHidden);
            }
            layers.push(2);

            // Create Node positions mapping
            nodesPositions = [];
            const marginX = 60;
            const spaceX = (annCanvas.width - 2 * marginX) / (layers.length - 1);

            for (let l = 0; l < layers.length; l++) {
                const layerNodes = [];
                const nodeCount = layers[l];
                const spaceY = (annCanvas.height - 80) / (nodeCount + 1);
                
                let layerLabel = "Hidden";
                if (l === 0) layerLabel = "Input";
                if (l === layers.length - 1) layerLabel = "Output";

                for (let n = 0; n < nodeCount; n++) {
                    layerNodes.push({
                        x: marginX + l * spaceX,
                        y: 40 + (n + 1) * spaceY,
                        label: `${layerLabel} Node ${n+1}`,
                        activation: (Math.random() * 0.9 + 0.1).toFixed(3)
                    });
                }
                nodesPositions.push(layerNodes);
            }

            // Create connections (weights)
            weights = [];
            for (let l = 0; l < nodesPositions.length - 1; l++) {
                const currentLayer = nodesPositions[l];
                const nextLayer = nodesPositions[l + 1];

                currentLayer.forEach((fromNode, fromIdx) => {
                    nextLayer.forEach((toNode, toIdx) => {
                        weights.push({
                            fromNode: fromNode,
                            toNode: toNode,
                            weight: (Math.random() * 2 - 1).toFixed(2), // between -1.0 and +1.0
                            fromLayer: l,
                            fromIndex: fromIdx,
                            toIndex: toIdx
                        });
                    });
                });
            }

            pulses = [];
            if (!isTraining) {
                trainingSteps = 0;
                classificationLoss = 0.6931;
                updateStatsUI();
            }
        }

        function updateStatsUI() {
            if (valSteps) valSteps.textContent = trainingSteps.toLocaleString();
            if (valLoss) valLoss.textContent = classificationLoss.toFixed(4);
            if (barLoss) {
                const percentage = Math.max(2, Math.min(100, classificationLoss * 100));
                barLoss.style.width = `${percentage}%`;
            }
        }

        // Draw connections and nodes
        function drawANN() {
            annCtx.clearRect(0, 0, annCanvas.width, annCanvas.height);

            const orangeColor = getThemeColor("--accent-orange", "#ff7b00");
            const blueColor = getThemeColor("--accent-blue", "#00d2ff");

            // 1. Draw connection weights lines
            weights.forEach(w => {
                const val = parseFloat(w.weight);
                const color = val > 0 ? orangeColor : blueColor;
                
                annCtx.strokeStyle = color;
                annCtx.globalAlpha = Math.abs(val) * 0.5 + 0.1;
                annCtx.lineWidth = Math.abs(val) * 3.5 + 0.5;
                
                annCtx.beginPath();
                annCtx.moveTo(w.fromNode.x, w.fromNode.y);
                annCtx.lineTo(w.toNode.x, w.toNode.y);
                annCtx.stroke();
            });
            annCtx.globalAlpha = 1.0;

            // 2. Draw animated pulses
            pulses.forEach((p, idx) => {
                p.x += (p.targetX - p.x) * p.speed;
                p.y += (p.targetY - p.y) * p.speed;

                annCtx.fillStyle = p.color;
                annCtx.shadowColor = p.color;
                annCtx.shadowBlur = 8;
                
                annCtx.beginPath();
                annCtx.arc(p.x, p.y, 4, 0, Math.PI * 2);
                annCtx.fill();
                
                // If pulse reached destination, remove it
                const dist = Math.hypot(p.targetX - p.x, p.targetY - p.y);
                if (dist < 2) {
                    pulses.splice(idx, 1);
                }
            });
            annCtx.shadowBlur = 0;

            // 3. Draw nodes
            nodesPositions.forEach((layer, lIdx) => {
                layer.forEach(node => {
                    const isInput = lIdx === 0;
                    const isOutput = lIdx === nodesPositions.length - 1;
                    const color = isInput ? orangeColor : (isOutput ? blueColor : "#ffffff");

                    annCtx.fillStyle = "#090f1a";
                    annCtx.strokeStyle = color;
                    annCtx.lineWidth = 2.5;
                    
                    // Draw outer node circle
                    annCtx.beginPath();
                    annCtx.arc(node.x, node.y, 11, 0, Math.PI * 2);
                    annCtx.fill();
                    annCtx.stroke();

                    // Inner core representing activation strength
                    annCtx.fillStyle = color;
                    annCtx.globalAlpha = parseFloat(node.activation);
                    annCtx.beginPath();
                    annCtx.arc(node.x, node.y, 6, 0, Math.PI * 2);
                    annCtx.fill();
                    annCtx.globalAlpha = 1.0;
                });
            });
        }

        // Trigger pulse particles flowing forward
        function triggerFeedforwardPulse() {
            const orangeColor = getThemeColor("--accent-orange", "#ff7b00");
            const blueColor = getThemeColor("--accent-blue", "#00d2ff");

            weights.forEach(w => {
                // Spawn a pulsing signal from current node to next node
                pulses.push({
                    x: w.fromNode.x,
                    y: w.fromNode.y,
                    targetX: w.toNode.x,
                    targetY: w.toNode.y,
                    speed: Math.random() * 0.05 + 0.04,
                    color: parseFloat(w.weight) > 0 ? orangeColor : blueColor
                });
            });
            playBeep(880, "sine", 0.03);
        }

        // Update weights slightly during backpropagation training step
        function performTrainingStep() {
            trainingSteps += Math.floor(Math.random() * 15) + 5;
            
            // Randomly decrease classification loss (logarithmic decay simulation)
            if (classificationLoss > 0.015) {
                classificationLoss -= classificationLoss * (Math.random() * 0.018 + 0.002);
            }

            // Adjust weights slightly closer to target
            weights.forEach(w => {
                let target = parseFloat(w.weight);
                target += (Math.random() * 0.15 - 0.075);
                // Clamp weights between -2.0 and +2.0
                w.weight = Math.max(-2.0, Math.min(2.0, target)).toFixed(2);
            });

            // Adjust nodes activation slightly
            nodesPositions.forEach(layer => {
                layer.forEach(n => {
                    let act = parseFloat(n.activation);
                    act += (Math.random() * 0.1 - 0.05);
                    n.activation = Math.max(0.01, Math.min(0.99, act)).toFixed(3);
                });
            });

            // Spawn floating backward error propagation pulses
            const orangeColor = getThemeColor("--accent-orange", "#ff7b00");
            const blueColor = getThemeColor("--accent-blue", "#00d2ff");

            if (Math.random() < 0.3) {
                // Pick 3 random weights to backpropagate signals backwards
                for (let i = 0; i < 3; i++) {
                    let w = weights[Math.floor(Math.random() * weights.length)];
                    pulses.push({
                        x: w.toNode.x,
                        y: w.toNode.y,
                        targetX: w.fromNode.x,
                        targetY: w.fromNode.y,
                        speed: 0.08,
                        color: Math.random() > 0.5 ? orangeColor : blueColor
                    });
                }
            }

            updateStatsUI();
        }

        // Hover Tooltip logic for weight/node values
        annCanvas.addEventListener("mousemove", (e) => {
            const rect = annCanvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;

            let hoveredItem = null;

            // 1. Check Node collision
            nodesPositions.forEach(layer => {
                layer.forEach(n => {
                    const dist = Math.hypot(n.x - mouseX, n.y - mouseY);
                    if (dist <= 13) {
                        hoveredItem = {
                            x: n.x,
                            y: n.y,
                            text: `${n.label}<br>Activation: ${n.activation}`
                        };
                    }
                });
            });

            // 2. Check Weights Line collision if no node is hovered
            if (!hoveredItem) {
                weights.forEach(w => {
                    // Distance from point to line segment formula
                    const x0 = mouseX;
                    const y0 = mouseY;
                    const x1 = w.fromNode.x;
                    const y1 = w.fromNode.y;
                    const x2 = w.toNode.x;
                    const y2 = w.toNode.y;

                    const lenSq = Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2);
                    let t = ((x0 - x1) * (x2 - x1) + (y0 - y1) * (y2 - y1)) / lenSq;
                    t = Math.max(0, Math.min(1, t));

                    const projX = x1 + t * (x2 - x1);
                    const projY = y1 + t * (y2 - y1);
                    const dist = Math.hypot(x0 - projX, y0 - projY);

                    if (dist <= 6) {
                        hoveredItem = {
                            x: projX,
                            y: projY,
                            text: `Weight: ${w.weight}`
                        };
                    }
                });
            }

            if (hoveredItem) {
                annTooltip.innerHTML = hoveredItem.text;
                annTooltip.style.left = `${hoveredItem.x + 15}px`;
                annTooltip.style.top = `${hoveredItem.y - 10}px`;
                annTooltip.style.opacity = "1";
            } else {
                annTooltip.style.opacity = "0";
            }
        });

        // Click actions
        if (selectLayers) selectLayers.addEventListener("change", initializeANN);
        if (selectNodes) selectNodes.addEventListener("change", initializeANN);
        if (selectActivation) {
            selectActivation.addEventListener("change", () => {
                playBeep(520, "sine", 0.05);
            });
        }

        if (btnFeedforward) {
            btnFeedforward.addEventListener("click", () => {
                triggerFeedforwardPulse();
            });
        }

        if (btnReset) {
            btnReset.addEventListener("click", () => {
                trainingSteps = 0;
                classificationLoss = 0.6931;
                initializeANN();
                playBeep(220, "sawtooth", 0.15);
            });
        }

        if (btnTrain) {
            btnTrain.addEventListener("click", () => {
                isTraining = !isTraining;
                if (isTraining) {
                    btnTrain.textContent = "STOP BACKPROPAGATION";
                    btnTrain.style.background = "#d92b2b";
                    btnTrain.style.borderColor = "#d92b2b";
                    btnTrain.style.boxShadow = "0 0 15px rgba(217,43,43,0.3)";
                    
                    trainInterval = setInterval(() => {
                        performTrainingStep();
                    }, 80);
                } else {
                    btnTrain.textContent = "START BACKPROPAGATION";
                    btnTrain.style.background = "var(--accent-blue)";
                    btnTrain.style.borderColor = "var(--accent-blue)";
                    btnTrain.style.boxShadow = "var(--border-glow-blue)";
                    clearInterval(trainInterval);
                }
                playBeep(isTraining ? 660 : 330, "sine", 0.1);
            });
        }

        // Start animation frame loops
        function animateANN() {
            drawANN();
            requestAnimationFrame(animateANN);
        }

        // Initialize & run
        initializeANN();
        animateANN();
        
        // Pulse automatically every 4 seconds to make screen alive
        setInterval(() => {
            if (ludoRunning || fighterRunning || snakeRunning) return; // skip if playing game to save cpu
            triggerFeedforwardPulse();
        }, 4000);
    }

        /* ==========================================================================
           Gradient Descent 3D Animation & Hamburger Menu
           ========================================================================== */
        const hamburgerMenu = document.getElementById('hamburger-menu');
        const hamburgerDropdown = document.getElementById('hamburger-dropdown');
        const btnGdAnimation = document.getElementById('btn-gd-animation');
        const gdModal = document.getElementById('gd-modal');
        const closeGdModal = document.getElementById('close-gd-modal');
        const btnGdStart = document.getElementById('btn-gd-start');
        const btnGdReset = document.getElementById('btn-gd-reset');
        
        let gdAnimationInterval = null;
        let gdCurrentStep = 0;
        const gdMaxSteps = 30;
        const learningRate = 0.15;
        
        // Hamburger menu toggle
        if (hamburgerMenu && hamburgerDropdown) {
            hamburgerMenu.addEventListener('click', (e) => {
                e.stopPropagation();
                hamburgerDropdown.classList.toggle('show');
            });
            document.addEventListener('click', () => {
                hamburgerDropdown.classList.remove('show');
            });
        }

        /* ==========================================================================
           Iconic Videos Modal & Dynamic Directory Scanner
           ========================================================================== */
        const btnIconicVideos = document.getElementById('btn-iconic-videos');
        const iconicModal = document.getElementById('iconic-videos-modal');
        const btnCloseIconicModal = document.getElementById('btn-close-iconic-modal');
        const iconicMainVideo = document.getElementById('iconic-main-video');
        const iconicVideoTitle = document.getElementById('iconic-video-title');
        const iconicVideoSubtitle = document.getElementById('iconic-video-subtitle');
        const iconicPlaylistContainer = document.getElementById('iconic-playlist-container');
        const iconicCountBadge = document.getElementById('iconic-videos-count-badge');

        let iconicVideosList = [];

        // Helper to format video filenames into clean titles
        function cleanVideoTitle(filename) {
            let name = filename.replace(/\.[^/.]+$/, ""); // remove extension
            name = name.replace(/_/g, " ").replace(/\s+/g, " "); // replace underscores
            return name.trim();
        }

        // Auto-discover video files from the /Iconic Videos/ folder
        async function loadIconicVideos() {
            let discoveredFiles = new Set();

            // Strategy 0: Check global window.ICONIC_VIDEOS_MANIFEST (works 100% on local file:// & static servers)
            if (window.ICONIC_VIDEOS_MANIFEST && Array.isArray(window.ICONIC_VIDEOS_MANIFEST)) {
                window.ICONIC_VIDEOS_MANIFEST.forEach(file => {
                    if (file && typeof file === 'string') {
                        let fName = file.trim();
                        if (!/\.(mp4|webm|mov|mkv|avi)$/i.test(fName)) fName += '.mp4';
                        discoveredFiles.add(fName);
                    }
                });
            }

            // Known videos fallback list
            const knownVideos = [
                "Avengers Assemble Scene - The Avengers (2012).mp4",
                "Cars_Mack Falls Asleep! _ Pixar Cars.mp4"
            ];

            // Strategy 1: Attempt to fetch videos.json manifest inside /Iconic Videos/
            try {
                const resJson = await fetch(`./Iconic%20Videos/videos.json?t=${Date.now()}`);
                if (resJson.ok) {
                    const jsonList = await resJson.json();
                    if (Array.isArray(jsonList)) {
                        jsonList.forEach(file => {
                            if (file && typeof file === 'string') {
                                let fName = file.trim();
                                if (!/\.(mp4|webm|mov|mkv|avi)$/i.test(fName)) {
                                    fName += '.mp4';
                                }
                                discoveredFiles.add(fName);
                            }
                        });
                    }
                }
            } catch (err) {
                console.log('videos.json scan info:', err);
            }

            // Strategy 2: Attempt HTTP directory listing scan from /Iconic Videos/
            try {
                const resDir = await fetch('./Iconic%20Videos/');
                if (resDir.ok) {
                    const htmlText = await resDir.text();
                    const hrefRegex = /href=["']?([^"' >]+\.(?:mp4|webm|mov|mkv|avi))["']?/gi;
                    let match;
                    while ((match = hrefRegex.exec(htmlText)) !== null) {
                        let filename = match[1];
                        if (filename.includes('/')) {
                            filename = filename.split('/').pop();
                        }
                        filename = decodeURIComponent(filename);
                        if (filename && !filename.startsWith('.')) {
                            discoveredFiles.add(filename);
                        }
                    }
                }
            } catch (err) {
                console.log('Directory listing scan info:', err);
            }

            // Strategy 3: Add known videos as guaranteed fallback
            knownVideos.forEach(v => discoveredFiles.add(v));

            // Convert set to structured array
            iconicVideosList = Array.from(discoveredFiles).map(file => ({
                filename: file,
                title: cleanVideoTitle(file),
                url: `./Iconic%20Videos/${encodeURIComponent(file)}`
            }));

            // Update badge count
            if (iconicCountBadge) {
                iconicCountBadge.textContent = `${iconicVideosList.length} ${iconicVideosList.length === 1 ? 'Video' : 'Videos'}`;
            }

            // Render playlist
            renderIconicPlaylist();
        }

        function renderIconicPlaylist() {
            if (!iconicPlaylistContainer) return;
            iconicPlaylistContainer.innerHTML = '';

            if (iconicVideosList.length === 0) {
                iconicPlaylistContainer.innerHTML = `<p style="color: var(--text-slate); font-size: 13px;">No videos found in /Iconic Videos/ folder.</p>`;
                return;
            }

            iconicVideosList.forEach((video, index) => {
                const card = document.createElement('div');
                card.className = `iconic-playlist-card ${index === 0 ? 'active' : ''}`;
                card.dataset.index = index;
                card.innerHTML = `
                    <span class="playlist-card-icon">🎬</span>
                    <div class="playlist-card-details">
                        <span class="playlist-card-title">${video.title}</span>
                        <span class="playlist-card-tag">Video File • MP4</span>
                    </div>
                `;

                card.addEventListener('click', () => {
                    playIconicVideo(index);
                });

                iconicPlaylistContainer.appendChild(card);
            });
        }

        function playIconicVideo(index) {
            if (!iconicVideosList[index]) return;
            const video = iconicVideosList[index];

            // Update active state in playlist cards
            const cards = iconicPlaylistContainer.querySelectorAll('.iconic-playlist-card');
            cards.forEach((c, idx) => {
                if (idx === index) {
                    c.classList.add('active');
                } else {
                    c.classList.remove('active');
                }
            });

            // Set video source & info
            if (iconicMainVideo) {
                iconicMainVideo.src = video.url;
                iconicMainVideo.load();
                iconicMainVideo.play().catch(e => console.log('Autoplay deferred until user interaction:', e));
            }
            if (iconicVideoTitle) iconicVideoTitle.textContent = video.title;
            if (iconicVideoSubtitle) iconicVideoSubtitle.textContent = `File: Iconic Videos/${video.filename}`;
        }

        function openIconicModal() {
            if (!iconicModal) return;
            iconicModal.classList.remove('hidden');
            iconicModal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden'; // prevent background scrolling

            // Load & refresh video list on open
            loadIconicVideos().then(() => {
                if (iconicVideosList.length > 0) {
                    playIconicVideo(0);
                }
            });
        }

        function closeIconicModal() {
            if (!iconicModal) return;
            iconicModal.classList.add('hidden');
            iconicModal.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = ''; // restore scrolling

            if (iconicMainVideo) {
                iconicMainVideo.pause();
            }
        }

        if (btnIconicVideos) {
            btnIconicVideos.addEventListener('click', openIconicModal);
        }

        if (btnCloseIconicModal) {
            btnCloseIconicModal.addEventListener('click', closeIconicModal);
        }

        if (iconicModal) {
            // Close when clicking backdrop outside container
            iconicModal.addEventListener('click', (e) => {
                if (e.target === iconicModal) {
                    closeIconicModal();
                }
            });
        }

        // ESC key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && iconicModal && !iconicModal.classList.contains('hidden')) {
                closeIconicModal();
            }
        });
});

