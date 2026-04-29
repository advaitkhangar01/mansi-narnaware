document.addEventListener("DOMContentLoaded", () => {
    // 1. Custom Cursor
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    window.addEventListener("mousemove", (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Smooth outline follow
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // 2. Magnetic Elements
    const magneticElements = document.querySelectorAll(".magnetic");
    
    magneticElements.forEach((el) => {
        el.addEventListener("mousemove", (e) => {
            const position = el.getBoundingClientRect();
            const x = e.pageX - position.left - position.width / 2;
            const y = e.pageY - position.top - position.height / 2;
            
            el.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
            document.body.classList.add("cursor-hover");
        });

        el.addEventListener("mouseout", () => {
            el.style.transform = "translate(0px, 0px)";
            document.body.classList.remove("cursor-hover");
        });
    });

    // 3. Typewriter Effect
    const typewriters = ["& Editorial Architect", "& Content Operator", "& Data Analyst", "& Growth Expert"];
    let i = 0;
    let timer;
    const typewriterElement = document.querySelector(".typewriter-text");

    function typeWriter(text, i, fnCallback) {
        if (i < text.length) {
            typewriterElement.innerHTML = text.substring(0, i + 1) + '<span aria-hidden="true"></span>';
            setTimeout(function() {
                typeWriter(text, i + 1, fnCallback);
            }, 100);
        } else if (typeof fnCallback == "function") {
            setTimeout(fnCallback, 2000);
        }
    }

    function startTextAnimation(i) {
        if (typeof typewriters[i] == "undefined") {
            setTimeout(function() {
                startTextAnimation(0);
            }, 20000);
        }
        if (i < typewriters.length) {
            typeWriter(typewriters[i], 0, function() {
                startTextAnimation(i + 1);
            });
        }
    }
    
    if (typewriterElement) {
        // startTextAnimation(0); // Uncomment for looping typewriter
    }

    // 4. GSAP Animations
    gsap.registerPlugin(ScrollTrigger);

    // Hero Parallax
    gsap.to(".hero-bg", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true
        } 
    });

    // Fade Up Elements
    const fadeUpElements = gsap.utils.toArray('.fade-up');
    fadeUpElements.forEach(element => {
        gsap.from(element, {
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: element,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        });
    });

    // 5. Number Counters
    const counters = document.querySelectorAll(".counter");
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        
        ScrollTrigger.create({
            trigger: counter,
            start: "top 90%",
            once: true,
            onEnter: () => {
                let count = 0;
                let isFloat = target % 1 !== 0;
                
                const updateCount = () => {
                    const inc = target / 100;
                    if(count < target) {
                        count += inc;
                        counter.innerText = isFloat ? count.toFixed(2) : Math.ceil(count);
                        setTimeout(updateCount, 15);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
            }
        });
    });

    // 6. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all others
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
                otherItem.querySelector('.faq-answer').style.paddingBottom = "0px";
            });
            
            // Toggle current
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 32 + "px"; // +32 for padding
                answer.style.paddingBottom = "32px";
            }
        });
    });

    // 7. Live Local Time
    const timeDisplay = document.getElementById('localTime');
    function updateTime() {
        if (!timeDisplay) return;
        const now = new Date();
        const options = { 
            timeZone: 'Asia/Kolkata', 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit',
            hour12: true 
        };
        const timeString = new Intl.DateTimeFormat('en-US', options).format(now);
        timeDisplay.textContent = `Based in India — ${timeString} Local Time`;
    }
    
    if (timeDisplay) {
        updateTime();
        setInterval(updateTime, 1000);
    }
    
    // 8. Natural Language Form (Mock Submit)
    const nlForm = document.querySelector('.nl-form');
    if (nlForm) {
        nlForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = nlForm.querySelector('button');
            const originalText = btn.innerText;
            btn.innerText = "Signal Sent. Talk Soon.";
            btn.style.backgroundColor = "#1DBF73"; // Success Green
            btn.style.color = "#000";
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = "";
                btn.style.color = "";
                nlForm.reset();
            }, 3000);
        });
    }

    // 9. Marquee Scroll Parallax
    gsap.to(".contact-marquee", {
        xPercent: -20,
        ease: "none",
        scrollTrigger: {
            trigger: ".contact-terminal",
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        }
    });

    // 10. SERP Slider Logic
    const sliderContainer = document.getElementById('sliderContainer');
    const sliderBefore = document.getElementById('sliderBefore');
    const sliderHandle = document.getElementById('sliderHandle');
    
    if (sliderContainer && sliderBefore && sliderHandle) {
        let isSliding = false;

        const startSlide = (e) => {
            isSliding = true;
            sliderHandle.style.cursor = 'grabbing';
        };

        const stopSlide = () => {
            isSliding = false;
            sliderHandle.style.cursor = 'ew-resize';
        };

        const slide = (e) => {
            if (!isSliding) return;
            
            // Get mouse/touch X position relative to container
            let clientX = e.clientX || (e.touches && e.touches[0].clientX);
            if (!clientX) return;
            
            const rect = sliderContainer.getBoundingClientRect();
            let x = clientX - rect.left;
            
            // Keep within bounds
            if (x < 0) x = 0;
            if (x > rect.width) x = rect.width;
            
            // Calculate percentage
            const percentage = (x / rect.width) * 100;
            
            // Update handle and before-image mask
            sliderHandle.style.left = `${percentage}%`;
            sliderBefore.style.width = `${percentage}%`;
        };

        sliderHandle.addEventListener('mousedown', startSlide);
        sliderHandle.addEventListener('touchstart', startSlide);

        window.addEventListener('mouseup', stopSlide);
        window.addEventListener('touchend', stopSlide);

        window.addEventListener('mousemove', slide);
        window.addEventListener('touchmove', slide);
    }

    // 11. Strategy Pipeline GSAP Animations
    const pipelineNodes = gsap.utils.toArray('.pipeline-node');
    if (pipelineNodes.length > 0) {
        // Hide initially
        gsap.set(pipelineNodes, { y: 50, opacity: 0 });

        // Fade in and slide up nodes perfectly synced to scroll
        gsap.to(pipelineNodes, {
            y: 0,
            opacity: 1,
            stagger: 0.2,
            ease: "none", // Linear ease works best for scrub
            scrollTrigger: {
                trigger: ".pipeline-container",
                start: "top 85%",
                end: "bottom 60%",
                scrub: 1 // Smooth scroll matching
            }
        });

        // Light up the nodes ("The Pulse") directly tied to scroll position
        pipelineNodes.forEach((node, index) => {
            const dot = node.querySelector('.node-dot');
            const card = node.querySelector('.node-content');
            
            ScrollTrigger.create({
                trigger: node,
                start: "top 65%", // Triggers when the node is roughly middle-screen
                end: "bottom 35%",
                onEnter: () => {
                    dot.classList.add('glow');
                    card.classList.add('glow-card');
                },
                onLeaveBack: () => {
                    dot.classList.remove('glow');
                    card.classList.remove('glow-card');
                },
                onLeave: () => {
                    // Turn off glow as you scroll past it, EXCEPT for the last node
                    if (index < pipelineNodes.length - 1) {
                        dot.classList.remove('glow');
                        card.classList.remove('glow-card');
                    }
                },
                onEnterBack: () => {
                    dot.classList.add('glow');
                    card.classList.add('glow-card');
                }
            });
        });
    }

    // 12. Mobile Hamburger Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Close on link click
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // 13. Vanilla 3D Tilt Effect for Glass Cards
    const tiltCards = document.querySelectorAll('.glass-card, .expertise-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // Max tilt 10deg
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.transition = 'none';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s ease';
        });
    });

    // 14. Interactive Knowledge Graph Canvas
    const canvas = document.getElementById('knowledge-graph');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        
        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };
        
        window.addEventListener('resize', resize);
        resize();
        
        const mouse = { x: null, y: null, radius: 150 };
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });
        
        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 1;
                this.baseX = this.x;
                this.baseY = this.y;
                this.density = (Math.random() * 30) + 1;
            }
            draw() {
                ctx.fillStyle = 'rgba(198, 167, 94, 0.8)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.closePath();
                ctx.fill();
            }
            update() {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                let forceDirectionX = dx / distance;
                let forceDirectionY = dy / distance;
                let maxDistance = mouse.radius;
                let force = (maxDistance - distance) / maxDistance;
                let directionX = forceDirectionX * force * this.density;
                let directionY = forceDirectionY * force * this.density;
                
                if (distance < mouse.radius) {
                    this.x -= directionX;
                    this.y -= directionY;
                } else {
                    if (this.x !== this.baseX) {
                        let dx = this.x - this.baseX;
                        this.x -= dx / 10;
                    }
                    if (this.y !== this.baseY) {
                        let dy = this.y - this.baseY;
                        this.y -= dy / 10;
                    }
                }
            }
        }
        
        const init = () => {
            particles = [];
            let numberOfParticles = (width * height) / 9000;
            for (let i = 0; i < numberOfParticles; i++) {
                particles.push(new Particle());
            }
        };
        
        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            for (let i = 0; i < particles.length; i++) {
                particles[i].draw();
                particles[i].update();
                
                // Draw lines connecting particles
                for (let j = i; j < particles.length; j++) {
                    let dx = particles[i].x - particles[j].x;
                    let dy = particles[i].y - particles[j].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < 100) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(198, 167, 94, ${1 - distance/100})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                        ctx.closePath();
                    }
                }
            }
            requestAnimationFrame(animate);
        };
        
        init();
        animate();
    }

    // 15. System Terminal Logger
    const terminal = document.getElementById('system-terminal');
    const terminalLogs = document.getElementById('terminal-logs');
    if (terminal && terminalLogs) {
        const logs = [
            { trigger: "#expertise", msg: "> Injecting Editorial Standards... [OK]" },
            { trigger: "#pipeline", msg: "> Parsing Semantic Intent Map..." },
            { trigger: "#serp-slider", msg: "> Extracting SERP Data... [RANK #1]" },
            { trigger: ".skills", msg: "> Scanning Analytics Tools..." },
            { trigger: "#contact", msg: "> Establishing Secure Comms Link..." }
        ];

        // Show terminal after scrolling past hero
        ScrollTrigger.create({
            trigger: ".credibility",
            start: "top center",
            onEnter: () => terminal.classList.add('visible'),
            onLeaveBack: () => terminal.classList.remove('visible')
        });

        logs.forEach(log => {
            ScrollTrigger.create({
                trigger: log.trigger,
                start: "top center",
                onEnter: () => {
                    const el = document.createElement('div');
                    el.className = 'log';
                    el.innerText = log.msg;
                    terminalLogs.appendChild(el);
                    // Keep only last 5 logs
                    if(terminalLogs.children.length > 5) {
                        terminalLogs.removeChild(terminalLogs.firstChild);
                    }
                }
            });
        });
    }

    // 16. Data Scramble Text
    const scrambleTexts = document.querySelectorAll('.scramble-text');
    const chars = '!<>-_\\\\/[]{}—=+*^?#________';
    
    scrambleTexts.forEach(el => {
        const originalText = el.innerText;
        
        ScrollTrigger.create({
            trigger: el,
            start: "top 80%",
            onEnter: () => {
                let iteration = 0;
                let interval = setInterval(() => {
                    el.innerText = originalText.split("")
                        .map((letter, index) => {
                            if(index < iteration) { return originalText[index]; }
                            return chars[Math.floor(Math.random() * chars.length)];
                        })
                        .join("");
                    
                    if(iteration >= originalText.length) { 
                        clearInterval(interval);
                    }
                    iteration += 1 / 3;
                }, 30);
            }
        });
    });

    // 17. Radar Node Scanning
    const radarNodes = document.querySelectorAll('.radar-node');
    if (radarNodes.length > 0) {
        // Approximate timing to match the 4s radar sweep animation
        const sweepDuration = 4000; 
        setInterval(() => {
            radarNodes.forEach((node, i) => {
                // Stagger the flash based on position (rough approximation)
                setTimeout(() => {
                    node.classList.add('scanned');
                    setTimeout(() => {
                        node.classList.remove('scanned');
                    }, 500); // Glow duration
                }, (i * (sweepDuration / radarNodes.length)));
            });
        }, sweepDuration);
    }
});
