(() => {
    const envelopeOverlay = document.getElementById('envelopeOverlay');
    const envelopeBox = document.getElementById('envelopeBox');
    const openInviteBtn = document.getElementById('openInviteBtn');
    const inviteShell = document.getElementById('inviteShell');

    const openInvitation = () => {
        if (!envelopeOverlay || !envelopeBox || !inviteShell) return;
        envelopeBox.classList.add('is-unsealed');
        setTimeout(() => {
            envelopeOverlay.classList.add('is-opening');
            setTimeout(() => {
                envelopeOverlay.style.display = 'none';
                inviteShell.classList.remove('is-hidden');
                revealVisible();
            }, 620);
        }, 550);
    };

    if (envelopeBox) {
        envelopeBox.addEventListener('click', openInvitation);
        envelopeBox.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openInvitation();
            }
        });
    }

    if (openInviteBtn) {
        openInviteBtn.addEventListener('click', openInvitation);
    }

    // Countdown to Feb 14, 2027 15:00 AST (UTC-4)
    const targetTime = new Date('2027-02-14T15:00:00-04:00').getTime();
    const updateCountdown = () => {
        const now = Date.now();
        const diff = Math.max(0, targetTime - now);
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        const elD = document.getElementById('cdDays');
        const elH = document.getElementById('cdHours');
        const elM = document.getElementById('cdMins');
        const elS = document.getElementById('cdSecs');
        if (elD) elD.textContent = String(days);
        if (elH) elH.textContent = String(hours).padStart(2, '0');
        if (elM) elM.textContent = String(mins).padStart(2, '0');
        if (elS) elS.textContent = String(secs).padStart(2, '0');
    };
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Save Date (.ics download)
    const calendarBtn = document.getElementById('calendarBtn');
    if (calendarBtn) {
        calendarBtn.addEventListener('click', () => {
            const ics = [
                'BEGIN:VCALENDAR',
                'VERSION:2.0',
                'PRODID:-//CaribbeanCodeStudios//ReneAndPaul//EN',
                'BEGIN:VEVENT',
                'DTSTART:20270214T190000Z',
                'DTEND:20270215T040000Z',
                'SUMMARY:Rene & Paul Wedding Celebration',
                'LOCATION:Trinidad & Tobago',
                'DESCRIPTION:Wedding Ceremony & Reception of Rene & Paul',
                'END:VEVENT',
                'END:VCALENDAR'
            ].join('\r\n');

            const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Rene-and-Paul-Wedding.ics';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    }

    // Mock WhatsApp RSVP handler
    const rsvpForm = document.getElementById('rsvpForm');
    const rsvpFeedback = document.getElementById('rsvpFeedback');
    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('guestName')?.value.trim() || 'Guest';
            const status = document.getElementById('attendance')?.value || 'Joyfully Accepts';
            const count = document.getElementById('guestCount')?.value || '1';
            const note = document.getElementById('guestNote')?.value.trim();

            let msg = `Hi! RSVP for Rene & Paul's Wedding (14 Feb 2027):\nName: ${name}\nResponse: ${status}\nGuests: ${count}`;
            if (note) msg += `\nNote: ${note}`;

            if (rsvpFeedback) {
                rsvpFeedback.textContent = 'Preview ready — in the live invite, this opens WhatsApp directly to your chosen number(s).';
            }
            window.open(`https://wa.me/18683256906?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        });
    }

    // Scroll reveal
    const revealEls = document.querySelectorAll('.reveal');
    const revealVisible = () => {
        const trigger = window.innerHeight * 0.9;
        revealEls.forEach((el) => {
            if (el.getBoundingClientRect().top < trigger) {
                el.classList.add('is-visible');
            }
        });
    };
    window.addEventListener('scroll', revealVisible, { passive: true });

    // Subtle floating gold & blush ambient dust
    const canvas = document.getElementById('ambientCanvas');
    if (canvas && canvas.getContext) {
        const ctx = canvas.getContext('2d');
        const particles = Array.from({ length: 28 }, () => ({
            x: Math.random(),
            y: Math.random(),
            r: 1.2 + Math.random() * 2.2,
            vy: 0.00025 + Math.random() * 0.00045,
            vx: (Math.random() - 0.5) * 0.0002,
            alpha: 0.15 + Math.random() * 0.35
        }));

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        const tick = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => {
                p.y -= p.vy;
                p.x += p.vx;
                if (p.y < -0.02) p.y = 1.02;
                if (p.x < -0.02) p.x = 1.02;
                if (p.x > 1.02) p.x = -0.02;

                ctx.beginPath();
                ctx.arc(p.x * canvas.width, p.y * canvas.height, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(237, 210, 132, ${p.alpha})`;
                ctx.fill();
            });
            requestAnimationFrame(tick);
        };
        tick();
    }
})();
