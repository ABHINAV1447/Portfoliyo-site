document.addEventListener('DOMContentLoaded', () => {

    // 1. Typewriter Effect for Hero Section
    const typeWriterElement = document.getElementById('typewriter');
    const words = [
        "Android Application Development",
        "Power Apps & Automation",
        "Database Management",
        "ASP.NET Web Apps"
    ];
    let typewriterTimeout;

    function typeWriter() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            typeWriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typeWriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000; // Pause before deleting
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Pause before writing next word
        }

        typewriterTimeout = setTimeout(typeWriter, typeSpeed);
    }

    // Start typewriter
    typewriterTimeout = setTimeout(typeWriter, 1000);


    // 2. Animated Counter for Metrics
    const counters = document.querySelectorAll('.counter');
    const speed = 50; // lower is slower counting animation

    const animateCounters = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        // Check if value has decimal
        const isFloat = counter.getAttribute('data-target').includes('.');

        const inc = target / speed;

        if (count < target) {
            if (isFloat) {
                counter.innerText = (count + inc).toFixed(1);
            } else {
                counter.innerText = Math.ceil(count + inc);
            }
            setTimeout(() => animateCounters(counter), 40);
        } else {
            counter.innerText = target;
        }
    };

    // Intersection Observer to trigger counter animation when in view
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const runCountersIfVisible = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const countersInView = entry.target.querySelectorAll('.counter');
                countersInView.forEach(animateCounters);
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    const metricsContainer = document.querySelector('.metrics-container');
    if (metricsContainer) {
        runCountersIfVisible.observe(metricsContainer);
    }


    // 3. Scrollspy Navbar (Highlight active section)
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.glass-nav a');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            // If scrolled past the section top (with offset)
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 4. Contact Form Simulated Logs Sequence
    const form = document.getElementById('contact-form');
    const contactConsole = document.getElementById('contact-console');
    const contactConsoleLogs = document.getElementById('contact-console-logs');

    if (form && contactConsole && contactConsoleLogs) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerText;
            btn.disabled = true;
            btn.innerText = "INITIALIZING...";

            // Clear previous console logs
            contactConsoleLogs.innerHTML = '';
            contactConsole.classList.remove('hidden');

            const logMessages = [
                { text: '> Initiating communication protocol...', type: 'info' },
                { text: `> Bounding identifiers: "${document.getElementById('name').value}"`, type: 'info' },
                { text: `> Binding feedback tunnel: "${document.getElementById('email').value}"`, type: 'info' },
                { text: '> Constructing encrypted data packets...', type: 'info' },
                { text: '> Handshaking with secure SMTP gateways...', type: 'info' },
                { text: '✓ Secure transmission socket established.', type: 'success' },
                { text: '✓ Payload packet uploaded successfully (200 OK).', type: 'success' },
                { text: '> Transmission socket disconnected successfully.', type: 'info' }
            ];

            for (const log of logMessages) {
                await new Promise(r => setTimeout(r, 600));
                const line = document.createElement('div');
                line.className = `console-line ${log.type}`;
                line.textContent = log.text;
                contactConsoleLogs.appendChild(line);
                contactConsoleLogs.scrollTop = contactConsoleLogs.scrollHeight;
            }

            btn.innerText = "TRANSMISSION_COMPLETE";
            btn.style.backgroundColor = "var(--accent-secondary)";
            btn.style.color = "#ffffff";
            form.reset();

            setTimeout(() => {
                btn.disabled = false;
                btn.innerText = originalText;
                btn.style.backgroundColor = "var(--text-main)";
                btn.style.color = "#ffffff";
                
                // Keep logs visible for 5s then fade out
                setTimeout(() => {
                    contactConsole.classList.add('hidden');
                }, 5000);
            }, 2000);
        });
    }

    // 5. Theme Toggle Logic
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
        const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        toggleBtn.innerHTML = savedTheme === 'dark' ? '☀️' : '🌙';

        toggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('portfolio-theme', newTheme);
            toggleBtn.innerHTML = newTheme === 'dark' ? '☀️' : '🌙';
        });
    }

    // 6. Ambient Cursor Spotlight Follower
    const spotlight = document.querySelector('.spotlight');
    if (spotlight) {
        window.addEventListener('mousemove', (e) => {
            document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
            document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
        });
    }

    // 7. Interactive Terminals CLI Run Simulation
    document.querySelectorAll('.ai-terminal-lines').forEach(terminal => {
        const originalLines = Array.from(terminal.querySelectorAll('.ai-line')).map(el => ({
            html: el.innerHTML,
            className: el.className
        }));

        terminal.style.position = 'relative';
        terminal.style.cursor = 'pointer';
        
        const overlay = document.createElement('div');
        overlay.className = 'terminal-overlay';
        overlay.innerHTML = '<span>⚡ CLICK TO INITIALIZE</span>';
        terminal.appendChild(overlay);

        let isRunning = false;
        terminal.addEventListener('click', async () => {
            if (isRunning) return;
            isRunning = true;
            overlay.classList.add('hidden');
            
            terminal.querySelectorAll('.ai-line').forEach(el => el.innerHTML = '');
            
            const lines = terminal.querySelectorAll('.ai-line');
            for (let i = 0; i < lines.length; i++) {
                const orig = originalLines[i];
                const el = lines[i];
                el.className = orig.className;
                
                if (orig.html.startsWith('$') || orig.html.startsWith('import') || orig.html.startsWith('&gt;') || orig.html.startsWith('&lt;')) {
                    const text = orig.html.replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&nbsp;/g, ' ');
                    let typed = '';
                    for (let c = 0; c < text.length; c++) {
                        typed += text[c];
                        el.textContent = typed;
                        await new Promise(r => setTimeout(r, 30));
                    }
                } else {
                    await new Promise(r => setTimeout(r, 200));
                    el.innerHTML = orig.html;
                }
            }
            
            const successLine = document.createElement('span');
            successLine.className = 'ai-line ai-green';
            successLine.style.opacity = '0';
            successLine.style.transition = 'opacity 0.3s ease';
            successLine.innerHTML = '⚡ [SYSTEM_SEQUENCE_COMPLETE]';
            terminal.appendChild(successLine);
            setTimeout(() => successLine.style.opacity = '1', 200);

            setTimeout(() => {
                successLine.remove();
                overlay.classList.remove('hidden');
                isRunning = false;
            }, 3000);
        });
    });

    // 8. 3D Particle Constellation Background (Three.js)
    const initThreeParticles = () => {
        const canvas = document.getElementById('hero-canvas');
        if (!canvas) return;

        let width = canvas.clientWidth;
        let height = canvas.clientHeight;

        // Scene, Camera, Renderer setup
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, width / height, 1, 1000);
        camera.position.z = 400;

        const renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            alpha: true, // Transparent to keep the gradient background visible
            antialias: true
        });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Particle settings
        const particleCount = 100;
        const positions = new Float32Array(particleCount * 3);
        const velocities = [];

        // Distribute particles inside a 3D volume
        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * width;
            positions[i * 3 + 1] = (Math.random() - 0.5) * height;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 200; // depth

            velocities.push({
                x: (Math.random() - 0.5) * 0.4,
                y: (Math.random() - 0.5) * 0.4,
                z: (Math.random() - 0.5) * 0.2
            });
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        // Get colors based on theme
        const getColors = () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            return {
                particle: new THREE.Color(isDark ? '#a855f7' : '#4f46e5'),
                line: new THREE.Color(isDark ? '#6366f1' : '#e2e8f0'),
                lineOpacity: isDark ? 0.25 : 0.4
            };
        };

        let currentColors = getColors();

        // Create particles material
        const particleMaterial = new THREE.PointsMaterial({
            color: currentColors.particle,
            size: 4,
            transparent: true,
            opacity: 0.8
        });

        const particles = new THREE.Points(geometry, particleMaterial);
        scene.add(particles);

        // Lines setup
        const maxConnections = 400;
        const linePositions = new Float32Array(maxConnections * 6);
        const lineGeometry = new THREE.BufferGeometry();
        lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

        const lineMaterial = new THREE.LineBasicMaterial({
            color: currentColors.line,
            transparent: true,
            opacity: currentColors.lineOpacity
        });

        const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
        scene.add(lines);

        // Mouse interaction
        let mouseX = 0;
        let mouseY = 0;
        let targetMouseX = 0;
        let targetMouseY = 0;
        const mouseRadius = 120;

        window.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            targetMouseX = ((e.clientX - rect.left) / width) * width - width / 2;
            targetMouseY = -(((e.clientY - rect.top) / height) * height - height / 2);
        });

        // Update colors when theme switches
        const updateThemeColors = () => {
            currentColors = getColors();
            particleMaterial.color.copy(currentColors.particle);
            lineMaterial.color.copy(currentColors.line);
            lineMaterial.opacity = currentColors.lineOpacity;
        };

        // Listen for theme toggle events
        const toggleButton = document.getElementById('theme-toggle');
        if (toggleButton) {
            toggleButton.addEventListener('click', () => {
                setTimeout(updateThemeColors, 50);
            });
        }

        // Animation loop
        const animate = () => {
            requestAnimationFrame(animate);

            mouseX += (targetMouseX - mouseX) * 0.05;
            mouseY += (targetMouseY - mouseY) * 0.05;

            const posArray = geometry.attributes.position.array;
            let lineIdx = 0;

            for (let i = 0; i < particleCount; i++) {
                let px = posArray[i * 3];
                let py = posArray[i * 3 + 1];
                let pz = posArray[i * 3 + 2];

                px += velocities[i].x;
                py += velocities[i].y;
                pz += velocities[i].z;

                const boundaryX = width / 2;
                const boundaryY = height / 2;
                if (Math.abs(px) > boundaryX) velocities[i].x *= -1;
                if (Math.abs(py) > boundaryY) velocities[i].y *= -1;
                if (Math.abs(pz) > 200) velocities[i].z *= -1;

                const dx = px - mouseX;
                const dy = py - mouseY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouseRadius) {
                    const force = (mouseRadius - dist) / mouseRadius;
                    px += (dx / dist) * force * 3;
                    py += (dy / dist) * force * 3;
                }

                posArray[i * 3] = px;
                posArray[i * 3 + 1] = py;
                posArray[i * 3 + 2] = pz;

                for (let j = i + 1; j < particleCount; j++) {
                    const jx = posArray[j * 3];
                    const jy = posArray[j * 3 + 1];
                    const jz = posArray[j * 3 + 2];

                    const lx = px - jx;
                    const ly = py - jy;
                    const lz = pz - jz;
                    const lDist = Math.sqrt(lx * lx + ly * ly + lz * lz);

                    if (lDist < 90 && lineIdx < maxConnections) {
                        linePositions[lineIdx * 6] = px;
                        linePositions[lineIdx * 6 + 1] = py;
                        linePositions[lineIdx * 6 + 2] = pz;

                        linePositions[lineIdx * 6 + 3] = jx;
                        linePositions[lineIdx * 6 + 4] = jy;
                        linePositions[lineIdx * 6 + 5] = jz;

                        lineIdx++;
                    }
                }
            }

            geometry.attributes.position.needsUpdate = true;
            lineGeometry.attributes.position.needsUpdate = true;

            lineGeometry.setDrawRange(0, lineIdx * 2);

            particles.rotation.y += 0.0005;
            lines.rotation.y += 0.0005;

            renderer.render(scene, camera);
        };

        const handleResize = () => {
            width = canvas.clientWidth;
            height = canvas.clientHeight;

            camera.aspect = width / height;
            camera.updateProjectionMatrix();

            renderer.setSize(width, height);
        };
        window.addEventListener('resize', handleResize);

        animate();
    };

    initThreeParticles();

    // 9. 3D Parallax Tilt Engine
    const initTilt = () => {
        const tiltElements = document.querySelectorAll('.tech-item, .metric-min-card, .project-card, .ai-card, .timeline-card');
        
        tiltElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const width = rect.width;
                const height = rect.height;
                
                const tiltX = ((y / height) - 0.5) * -15; 
                const tiltY = ((x / width) - 0.5) * 15;
                
                el.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
            });
            
            el.addEventListener('mouseleave', () => {
                el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            });
        });
    };
    initTilt();

    // 10. Dynamic Project Modal populator & Closer
    const projectModal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalType = document.getElementById('modal-project-type');
    const modalTitle = document.getElementById('modal-project-title');
    const modalDesc = document.getElementById('modal-project-desc');
    const modalTech = document.getElementById('modal-project-tech');
    const modalDemo = document.getElementById('modal-demo-link');
    const modalSource = document.getElementById('modal-source-link');

    document.querySelectorAll('.trigger-project-modal').forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const card = trigger.closest('.project-card');
            if (card && projectModal) {
                modalType.textContent = card.getAttribute('data-type');
                modalTitle.textContent = card.getAttribute('data-title');
                modalDesc.textContent = card.getAttribute('data-desc');
                
                modalTech.innerHTML = '';
                const techList = card.getAttribute('data-tech').split(',');
                techList.forEach(t => {
                    const tag = document.createElement('span');
                    tag.textContent = t.trim();
                    modalTech.appendChild(tag);
                });

                const demoUrl = card.getAttribute('data-demo');
                const sourceUrl = card.getAttribute('data-source');

                if (demoUrl && demoUrl !== '#') {
                    modalDemo.href = demoUrl;
                    modalDemo.style.display = 'inline-block';
                } else {
                    modalDemo.style.display = 'none';
                }

                if (sourceUrl && sourceUrl !== '#') {
                    modalSource.href = sourceUrl;
                    modalSource.style.display = 'inline-block';
                } else {
                    modalSource.style.display = 'none';
                }

                projectModal.classList.remove('hidden');
            }
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            projectModal.classList.add('hidden');
        });
    }

    // 11. CV PDF Modal Viewer
    const cvModal = document.getElementById('cv-modal');
    const viewCvBtn = document.getElementById('view-cv-btn');
    const cvCloseBtn = document.getElementById('cv-close-btn');

    if (viewCvBtn && cvModal) {
        viewCvBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cvModal.classList.remove('hidden');
        });
    }

    if (cvCloseBtn) {
        cvCloseBtn.addEventListener('click', () => {
            cvModal.classList.add('hidden');
        });
    }

    // Close on click outside modal window
    window.addEventListener('click', (e) => {
        if (e.target === projectModal) {
            projectModal.classList.add('hidden');
        }
        if (e.target === cvModal) {
            cvModal.classList.add('hidden');
        }
    });

    // 12. CLI Interactive Terminal Parser
    const heroTerminal = document.getElementById('hero-terminal');
    const cliInput = document.getElementById('cli-input');
    const cliOutput = document.getElementById('cli-output');
    let isCliMode = false;

    if (heroTerminal && cliInput && cliOutput) {
        heroTerminal.addEventListener('click', () => {
            if (!isCliMode) {
                isCliMode = true;
                clearTimeout(typewriterTimeout);
                typeWriterElement.style.display = 'none';
                const cursor = heroTerminal.querySelector('.cursor');
                if (cursor) cursor.style.display = 'none';
                cliInput.classList.remove('hidden');
                cliOutput.classList.remove('hidden');
                cliInput.focus();
                
                cliOutput.innerHTML = '<div class="cli-output-line" style="color:var(--text-muted)">Type <span style="color:var(--accent-secondary)">/help</span> to view active systems commands, or <span style="color:var(--accent-secondary)">/exit</span> to return.</div>';
            }
        });

        cliInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const cmd = cliInput.value.trim();
                cliInput.value = '';
                if (cmd) {
                    executeCommand(cmd);
                }
            }
        });
    }

    const executeCommand = (cmd) => {
        const lowerCmd = cmd.toLowerCase();
        let outputLines = [];

        outputLines.push(`<span style="color:var(--text-muted)">$ ${cmd}</span>`);

        if (lowerCmd === '/help') {
            outputLines.push('Available CLI commands:');
            outputLines.push('  <span style="color:var(--accent-primary)">/skills</span>    - List core competencies');
            outputLines.push('  <span style="color:var(--accent-primary)">/projects</span>  - Show details of deployed modules');
            outputLines.push('  <span style="color:var(--accent-primary)">/about</span>     - Display philosophy & background');
            outputLines.push('  <span style="color:var(--accent-primary)">/theme dark</span> - Switch theme to dark mode');
            outputLines.push('  <span style="color:var(--accent-primary)">/theme light</span>- Switch theme to light mode');
            outputLines.push('  <span style="color:var(--accent-primary)">/clear</span>    - Clear logs screen');
            outputLines.push('  <span style="color:var(--accent-primary)">/exit</span>     - Return to automated typewriter');
        } else if (lowerCmd === '/skills') {
            outputLines.push('CORE COMPETENCIES:');
            outputLines.push('  [Languages] : Java, Python, SQL, C#, JavaScript, HTML5/CSS3');
            outputLines.push('  [Low Code]  : Power Apps, Power Automate, SharePoint');
            outputLines.push('  [Databases] : MySQL, SQL Server, SharePoint Lists');
        } else if (lowerCmd === '/projects') {
            outputLines.push('DEPLOYED MODULES:');
            outputLines.push('  1. Expense Tracker  - Java, XML, MySQL (Android Mobile App)');
            outputLines.push('  2. Car Care System  - ASP.NET Core, SQL Server (Web Application)');
            outputLines.push('  3. Mechanic Runner  - Canvas, Vanilla JavaScript (Browser Game)');
        } else if (lowerCmd === '/about') {
            outputLines.push('ENGINEERING PHILOSOPHY:');
            outputLines.push('  "Workflow optimization through automation. Traditional software');
            outputLines.push('   development (Java/Python) paired with enterprise tooling (Power Apps)."');
        } else if (lowerCmd === '/theme dark') {
            const toggle = document.getElementById('theme-toggle');
            if (toggle) {
                if (document.documentElement.getAttribute('data-theme') !== 'dark') {
                    toggle.click();
                }
            }
            outputLines.push('<span style="color:#4ade80">✓ Theme updated to DARK mode.</span>');
        } else if (lowerCmd === '/theme light') {
            const toggle = document.getElementById('theme-toggle');
            if (toggle) {
                if (document.documentElement.getAttribute('data-theme') === 'dark') {
                    toggle.click();
                }
            }
            outputLines.push('<span style="color:#4ade80">✓ Theme updated to LIGHT mode.</span>');
        } else if (lowerCmd === '/clear') {
            cliOutput.innerHTML = '';
            return;
        } else if (lowerCmd === '/exit') {
            isCliMode = false;
            cliInput.classList.add('hidden');
            cliOutput.classList.add('hidden');
            cliOutput.innerHTML = '';
            typeWriterElement.style.display = 'inline';
            const cursor = heroTerminal.querySelector('.cursor');
            if (cursor) cursor.style.display = 'inline';
            setTimeout(typeWriter, 1000);
            return;
        } else {
            outputLines.push(`<span style="color:#ef4444">Command not found: "${cmd}". Type /help for assistance.</span>`);
        }

        outputLines.forEach(lineText => {
            const line = document.createElement('div');
            line.className = 'cli-output-line';
            line.innerHTML = lineText;
            cliOutput.appendChild(line);
        });

        cliOutput.scrollTop = cliOutput.scrollHeight;
    };

});
