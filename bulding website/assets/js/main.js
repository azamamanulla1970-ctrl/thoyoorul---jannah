// Mobile nav toggle
(function(){
	const toggle = document.querySelector('.nav-toggle');
	const nav = document.getElementById('nav');
	if (toggle && nav) {
		toggle.addEventListener('click', function(){
			const isOpen = nav.classList.toggle('open');
			toggle.setAttribute('aria-expanded', String(isOpen));
		});
	}
})();

// Footer year
(function(){
	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

// Admission form -> WhatsApp prefill
(function(){
	const form = document.getElementById('admissionForm');
	if (!form) return;
	form.addEventListener('submit', function(e){
		e.preventDefault();
		const name = document.getElementById('name').value.trim();
		const age = document.getElementById('age').value.trim();
		const course = document.getElementById('course').value.trim();
		const language = document.getElementById('language').value.trim();
		const time = document.getElementById('time').value.trim();
		const whatsapp = document.getElementById('whatsapp').value.trim();

		const lines = [
			'Assalamu Alaikum, I would like to join Thoyoorul Jannah Qur’an Maadrasa.',
			`Name: ${name}`,
			`Age: ${age}`,
			`Course: ${course}`,
			`Preferred Language: ${language}`,
			`Preferred Time: ${time}`,
			`My WhatsApp: ${whatsapp}`
		];
		const msg = encodeURIComponent(lines.join('\n'));
		const phone = '94771702382';
		const url = `https://wa.me/${phone}?text=${msg}`;
		window.open(url, '_blank', 'noopener');
	});
})();



