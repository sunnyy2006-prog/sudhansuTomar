// ========================================================
// THEME TOGGLE WITH LOCALSTORAGE PERSISTENCE
// ========================================================
(function initTheme(){
	const root = document.documentElement;
	const toggleBtn = document.getElementById('themeToggle');
	const stored = localStorage.getItem('theme') || 'dark';
	
	root.setAttribute('data-theme', stored);
	
	function updateIcon(){
		const mode = root.getAttribute('data-theme');
		if(!toggleBtn) return;
		toggleBtn.innerHTML = mode === 'light' 
			? '<i class="fa-solid fa-moon"></i>' 
			: '<i class="fa-solid fa-sun"></i>';
	}
	
	updateIcon();
	
	if(toggleBtn){
		toggleBtn.addEventListener('click', () => {
			const current = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
			root.setAttribute('data-theme', current);
			localStorage.setItem('theme', current);
			updateIcon();
		});
	}
})();

// ========================================================
// DYNAMIC HERO ROLE TYPIST (TERMINAL EFFECT)
// ========================================================
(function initRoleTypist(){
	const roleEl = document.getElementById('roleTyped');
	if(!roleEl) return;

	const roles = [
		'Full Stack Developer',
		'AI & ML Explorer',
		'C++ & Python Problem Solver',
		'Software Engineering Enthusiast',
		'CSE Undergraduate @ LIET'
	];

	let roleIndex = 0;
	let charIndex = 0;
	let isDeleting = false;
	let typingDelay = 90;

	function typeRole(){
		const currentRole = roles[roleIndex];

		if(isDeleting){
			roleEl.textContent = currentRole.substring(0, charIndex - 1);
			charIndex--;
			typingDelay = 45;
		} else {
			roleEl.textContent = currentRole.substring(0, charIndex + 1);
			charIndex++;
			typingDelay = 95;
		}

		if(!isDeleting && charIndex === currentRole.length){
			// Pause before deleting
			typingDelay = 2200;
			isDeleting = true;
		} else if(isDeleting && charIndex === 0){
			isDeleting = false;
			roleIndex = (roleIndex + 1) % roles.length;
			typingDelay = 400;
		}

		setTimeout(typeRole, typingDelay);
	}

	setTimeout(typeRole, 600);
})();

// ========================================================
// MOUSE-REACTIVE PARTICLE UNIVERSE CANVAS (CLEAN & SUBTLE)
// ========================================================
(function initParticleCanvas(){
	const canvas = document.getElementById('particleCanvas');
	if(!canvas) return;

	const ctx = canvas.getContext('2d');
	let width = (canvas.width = window.innerWidth);
	let height = (canvas.height = window.innerHeight);

	const particles = [];
	const particleCount = Math.min(35, Math.floor(window.innerWidth / 36));

	class Particle{
		constructor(){
			this.x = Math.random() * width;
			this.y = Math.random() * height;
			this.vx = (Math.random() - 0.5) * 0.25;
			this.vy = (Math.random() - 0.5) * 0.25;
			this.size = Math.random() * 1.5 + 0.8;
		}

		update(){
			this.x += this.vx;
			this.y += this.vy;
			if(this.x < 0) this.x = width;
			if(this.x > width) this.x = 0;
			if(this.y < 0) this.y = height;
			if(this.y > height) this.y = 0;
		}

		draw(){
			ctx.beginPath();
			ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
			ctx.fillStyle = 'rgba(148, 163, 184, 0.18)';
			ctx.fill();
		}
	}

	for(let i = 0; i < particleCount; i++){
		particles.push(new Particle());
	}

	function animate(){
		ctx.clearRect(0, 0, width, height);

		// Subtle, delicate connections
		for(let i = 0; i < particles.length; i++){
			const p1 = particles[i];
			for(let j = i + 1; j < particles.length; j++){
				const p2 = particles[j];
				const dx = p1.x - p2.x;
				const dy = p1.y - p2.y;
				const dist = Math.hypot(dx, dy);

				if(dist < 110){
					ctx.beginPath();
					ctx.moveTo(p1.x, p1.y);
					ctx.lineTo(p2.x, p2.y);
					const alpha = (1 - dist / 110) * 0.08;
					ctx.strokeStyle = 'rgba(148, 163, 184, ' + alpha + ')';
					ctx.lineWidth = 0.5;
					ctx.stroke();
				}
			}
		}

		particles.forEach(p => {
			p.update();
			p.draw();
		});

		requestAnimationFrame(animate);
	}
	animate();

	window.addEventListener('resize', () => {
		width = canvas.width = window.innerWidth;
		height = canvas.height = window.innerHeight;
	});
})();

// ========================================================
// CURSOR-FOLLOWING SPOTLIGHT ON CARDS
// ========================================================
(function initSpotlightCards(){
	const cards = document.querySelectorAll('.card, .connect-card, .stat-card');
	cards.forEach(card => {
		card.addEventListener('mousemove', (e) => {
			const rect = card.getBoundingClientRect();
			const x = e.clientX - rect.left;
			const y = e.clientY - rect.top;
			card.style.setProperty('--mouse-x', `${x}px`);
			card.style.setProperty('--mouse-y', `${y}px`);
		});
	});
})();

// ========================================================
// 3D PERSPECTIVE TILT ON PORTRAIT
// ========================================================
(function initPortraitTilt(){
	const hero = document.querySelector('.hero');
	const portraitCard = document.getElementById('portraitCard');
	if(!hero || !portraitCard) return;

	hero.addEventListener('mousemove', (e) => {
		const rect = hero.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const y = e.clientY - rect.top;

		const centerX = rect.width / 2;
		const centerY = rect.height / 2;

		const rotateY = ((x - centerX) / centerX) * 12;
		const rotateX = -((y - centerY) / centerY) * 12;

		portraitCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
	});

	hero.addEventListener('mouseleave', () => {
		portraitCard.style.transform = 'perspective(1000px) rotateX(4deg) rotateY(-6deg)';
	});
})();

// ========================================================
// SCROLL REVEAL & NAVIGATION SCROLLSPY
// ========================================================
(function initScrollEffects(){
	// Reveal on scroll
	const reveals = document.querySelectorAll('.reveal');
	const observer = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if(entry.isIntersecting){
				entry.target.classList.add('visible');
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.1 });

	reveals.forEach(el => observer.observe(el));

	// Nav scrollspy
	const sections = document.querySelectorAll('section[id]');
	const navLinks = document.querySelectorAll('.nav-link');

	window.addEventListener('scroll', () => {
		let current = '';
		const scrollPos = window.scrollY + 140;

		sections.forEach(section => {
			const top = section.offsetTop;
			const height = section.offsetHeight;
			if(scrollPos >= top && scrollPos < top + height){
				current = section.getAttribute('id');
			}
		});

		navLinks.forEach(link => {
			link.classList.remove('active');
			if(link.getAttribute('href') === `#${current}`){
				link.classList.add('active');
			}
		});
	});

	// Back to top button
	const backToTop = document.getElementById('backToTop');
	const yearSpan = document.getElementById('year');
	if(yearSpan) yearSpan.textContent = new Date().getFullYear();

	if(backToTop){
		window.addEventListener('scroll', () => {
			if(window.scrollY > 350){
				backToTop.classList.add('visible');
			} else {
				backToTop.classList.remove('visible');
			}
		});

		backToTop.addEventListener('click', () => {
			window.scrollTo({ top: 0, behavior: 'smooth' });
		});
	}
})();

// ========================================================
// FORMSPREE CONTACT FORM SUBMISSION
// ========================================================
(function initContactForm(){
	const form = document.getElementById('contactForm');
	const status = document.getElementById('formStatus');
	if(!form || !status) return;

	form.addEventListener('submit', async (e) => {
		e.preventDefault();
		const data = new FormData(form);

		status.textContent = 'Sending message...';
		status.style.color = 'var(--text-secondary)';
		status.hidden = false;

		try{
			const response = await fetch(form.action, {
				method: 'POST',
				body: data,
				headers: { 'Accept': 'application/json' }
			});

			if(response.ok){
				status.textContent = '✅ Thank you! Your message has been sent successfully. I will get back to you soon!';
				status.style.color = '#22c55e';
				form.reset();
			} else {
				throw new Error('Form submission failed');
			}
		} catch(error){
			status.textContent = '❌ Unable to send message right now. Please email directly at stomar532006@gmail.com.';
			status.style.color = '#ef4444';
		}
	});
})();
