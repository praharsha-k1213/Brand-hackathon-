document.addEventListener('DOMContentLoaded', () => {
    
    /* -------------------------------------------------------------------------- */
    /* Intersection Observer for Fade-Ins                                         */
    /* -------------------------------------------------------------------------- */
    const faders = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    /* -------------------------------------------------------------------------- */
    /* Parallax Background Effect                                                 */
    /* -------------------------------------------------------------------------- */
    const heroBg = document.querySelector('.hero-bg');
    
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        if (heroBg) {
            // Move background down at half the scroll speed
            heroBg.style.transform = `translateY(${scrollPosition * 0.4}px)`;
        }
    });

    /* -------------------------------------------------------------------------- */
    /* 3D Tilt Effect for Cards                                                   */
    /* -------------------------------------------------------------------------- */
    const tiltElements = document.querySelectorAll('.tiltable');

    tiltElements.forEach(el => {
        el.addEventListener('mousemove', handleTilt);
        el.addEventListener('mouseleave', resetTilt);
    });

    function handleTilt(e) {
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        
        // Calculate mouse position relative to card center
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Calculate rotation based on cursor pos
        const rotateX = ((y - centerY) / centerY) * -10; // Max 10 deg
        const rotateY = ((x - centerX) / centerX) * 10;
        
        // Apply transform
        el.style.transform = `perspective(1000px) scale(1.02) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        el.style.transition = 'transform 0.1s ease-out';
        
        // Dynamic glare effect (optional)
        const glowX = (x / rect.width) * 100;
        const glowY = (y / rect.height) * 100;
        el.style.background = `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 50%, rgba(255,255,255,0) 100%)`;
    }

    function resetTilt(e) {
        const el = e.currentTarget;
        el.style.transform = 'perspective(1000px) scale(1) rotateX(0) rotateY(0)';
        el.style.transition = 'transform 0.5s ease-out';
        
        // Reset background if it's a glass card (re-apply original CSS var)
        if(el.classList.contains('glass')) {
            el.style.background = 'var(--glass-bg)';
        } else {
            el.style.background = '';
        }
    }

    /* -------------------------------------------------------------------------- */
    /* Mobile Menu Toggle                                                         */
    /* -------------------------------------------------------------------------- */
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if(menuToggle) {
        menuToggle.addEventListener('click', () => {
            // We just need a simple toggle, so let's use a class
            // In a real app we'd add CSS for this 'active' class
            menuToggle.classList.toggle('active');
            
            if(navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'var(--bg-dark)';
                navLinks.style.padding = '20px';
                navLinks.style.borderRadius = '0 0 16px 16px';
            }
        });
    }

    /* ========================================================================== */
    /* Level 2 Advanced Features: DOM Injections & Logic                          */
    /* ========================================================================== */

    // 1. Scroll Progress Bar
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    });

    // 2. Custom Cursor
    const cursorDot = document.createElement('div');
    cursorDot.className = 'cursor-dot';
    const cursorOutline = document.createElement('div');
    cursorOutline.className = 'cursor-outline';
    
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorOutline);

    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;
    let targetX = currentX;
    let targetY = currentY;

    window.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        
        // Dot moves instantly
        cursorDot.style.left = `${targetX}px`;
        cursorDot.style.top = `${targetY}px`;
    });

    // Smooth follower for outline
    function animateCursor() {
        // Ease the outline towards target
        currentX += (targetX - currentX) * 0.15;
        currentY += (targetY - currentY) * 0.15;
        
        cursorOutline.style.left = `${currentX}px`;
        cursorOutline.style.top = `${currentY}px`;
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Cursor Hover States
    const hoverables = document.querySelectorAll('a, button, .tiltable, input, select, textarea');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.width = '60px';
            cursorOutline.style.height = '60px';
            cursorOutline.style.backgroundColor = 'rgba(0, 242, 254, 0.1)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.width = '40px';
            cursorOutline.style.height = '40px';
            cursorOutline.style.backgroundColor = 'transparent';
        });
    });if (window.innerWidth <= 900) { document.body.style.cursor = 'auto'; cursorDot.style.display='none'; cursorOutline.style.display='none'; }

    // 3. Magnetic Buttons
    const magneticButtons = document.querySelectorAll('.btn-primary, .btn-secondary, .brand-logo');
    magneticButtons.forEach(btn => {
        btn.classList.add('magnetic');
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const h = rect.width / 2;
            const v = rect.height / 2;
            
            const x = e.clientX - rect.left - h;
            const y = e.clientY - rect.top - v;
            
            // Pull the button towards cursor slightly
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // 4. Particle Canvas Background
    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    // Insert behind everything
    document.body.insertBefore(canvas, document.body.firstChild);
    const ctx = canvas.getContext('2d');
    
    let particlesArray;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.1;
            this.speedX = (Math.random() * 1) - 0.5;
            this.speedY = (Math.random() * 1) - 0.5;
            this.color = 'rgba(0, 242, 254, ' + (Math.random() * 0.5 + 0.1) + ')';
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        let numberOfParticles = (canvas.width * canvas.height) / 15000;
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
            
            // Draw lines between close particles
            for (let j = i; j < particlesArray.length; j++) {
                const dx = particlesArray[i].x - particlesArray[j].x;
                const dy = particlesArray[i].y - particlesArray[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 242, 254, ${1 - distance/100})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                    ctx.closePath();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    
    initParticles();
    animateParticles();

    // 5. Hero Title Reveal Animation
    const heroTitles = document.querySelectorAll('.hero-title');
    heroTitles.forEach(title => {
        title.style.clipPath = 'polygon(0 0, 0 0, 0 100%, 0% 100%)';
        title.style.transition = 'clip-path 1.5s cubic-bezier(0.19, 1, 0.22, 1) 0.5s';
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                title.style.clipPath = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)';
            });
        });
    });

});
