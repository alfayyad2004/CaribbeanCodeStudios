/* =====================================================================
   Rajesh Maharajh & Matika Joseph — Bespoke Luxury Wedding Suite
   Ambient Gold-Leaf Canvas, Envelope Ceremony, Music, Per-Field Copy & RSVP
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const envelopeOverlay = document.getElementById('envelopeOverlay');
    const envelopeStage = document.getElementById('envelopeStage');
    const openInviteBtn = document.getElementById('openInviteBtn');
    const bgAudio = document.getElementById('weddingAudio');
    const musicToggle = document.getElementById('musicToggle');
    const musicState = document.getElementById('musicState');

    let isEnvelopeOpened = false;
    let isPlaying = false;
    let audioUnavailable = false;

    /* -----------------------------------------------------------------
       1. Ambient Champagne-Gold Leaf & Rose Bokeh Canvas Particles
       ----------------------------------------------------------------- */
    const prefersReducedMotion =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function createGoldDustAnimation(canvasEl, options) {
        if (!canvasEl || prefersReducedMotion) return { stop: () => {} };
        const ctx = canvasEl.getContext('2d');
        if (!ctx) return { stop: () => {} };

        let width = 0;
        let height = 0;
        let rafId = null;
        let stopped = false;

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = canvasEl.clientWidth || window.innerWidth;
            height = canvasEl.clientHeight || window.innerHeight;
            canvasEl.width = Math.floor(width * dpr);
            canvasEl.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        resize();
        window.addEventListener('resize', resize);

        const particles = Array.from({ length: options.count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            size: options.minSize + Math.random() * (options.maxSize - options.minSize),
            speedY: -(options.minSpeed + Math.random() * options.maxSpeed),
            driftAmp: 0.25 + Math.random() * 0.65,
            driftFreq: 0.004 + Math.random() * 0.008,
            phase: Math.random() * Math.PI * 2,
            rotation: Math.random() * Math.PI * 2,
            rotSpeed: (Math.random() - 0.5) * 0.014,
            baseAlpha: options.minAlpha + Math.random() * (options.maxAlpha - options.minAlpha),
            isLeaf: Math.random() > 0.45,
            tint: Math.random() > 0.78 ? options.secondaryColor : options.primaryColor
        }));

        const bursts = [];
        const flashes = [];

        function spawnCannonBurst(originX, originY, angleBase) {
            const palette = ['#F6E2A5', '#D9B972', '#C59B43', '#FFFDF9', '#9E1B24', '#E8C56E'];

            // Muzzle flash + expanding gold shockwave ring
            flashes.push({
                x: originX,
                y: originY,
                radius: 8,
                maxRadius: 68,
                alpha: 0.95
            });

            // Soft ivory-gold smoke puffs
            for (let s = 0; s < 8; s += 1) {
                const sAngle = angleBase + (Math.random() - 0.5) * 0.7;
                const sSpeed = 1.1 + Math.random() * 2.2;
                bursts.push({
                    isSmoke: true,
                    x: originX,
                    y: originY,
                    vx: Math.cos(sAngle) * sSpeed,
                    vy: Math.sin(sAngle) * sSpeed - 0.6,
                    gravity: -0.015,
                    size: 10 + Math.random() * 14,
                    rotation: 0,
                    rotSpeed: 0,
                    alpha: 0.34,
                    decay: 0.008,
                    tint: '#F8F2E6'
                });
            }

            // Gold-leaf & crimson confetti shower
            for (let i = 0; i < 46; i += 1) {
                const spread = (Math.random() - 0.5) * 0.95;
                const angle = angleBase + spread;
                const speed = 4.2 + Math.random() * 6.8;
                bursts.push({
                    isSmoke: false,
                    x: originX,
                    y: originY,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed - 1.6,
                    gravity: 0.11 + Math.random() * 0.05,
                    size: 2.5 + Math.random() * 4.2,
                    rotation: Math.random() * Math.PI * 2,
                    rotSpeed: (Math.random() - 0.5) * 0.2,
                    alpha: 1,
                    decay: 0.009 + Math.random() * 0.007,
                    tint: palette[Math.floor(Math.random() * palette.length)]
                });
            }
        }

        let tick = 0;

        function render() {
            if (stopped) return;
            tick += 1;
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i += 1) {
                const p = particles[i];
                p.y += p.speedY;
                p.x += Math.sin(tick * p.driftFreq + p.phase) * p.driftAmp;
                p.rotation += p.rotSpeed;

                if (p.y < -20) {
                    p.y = height + 20;
                    p.x = Math.random() * width;
                }
                if (p.x < -20) p.x = width + 20;
                if (p.x > width + 20) p.x = -20;

                const twinkle = 0.65 + 0.35 * Math.sin(tick * 0.02 + p.phase);
                const alpha = p.baseAlpha * twinkle;

                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rotation);
                ctx.globalAlpha = alpha;
                ctx.fillStyle = p.tint;

                if (p.isLeaf) {
                    ctx.beginPath();
                    ctx.moveTo(0, -p.size * 1.4);
                    ctx.lineTo(p.size * 0.75, 0);
                    ctx.lineTo(0, p.size * 1.4);
                    ctx.lineTo(-p.size * 0.75, 0);
                    ctx.closePath();
                    ctx.fill();
                } else {
                    ctx.beginPath();
                    ctx.arc(0, 0, p.size, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.restore();
            }

            // Celebratory cannon muzzle flashes & shockwave rings
            for (let f = flashes.length - 1; f >= 0; f -= 1) {
                const fl = flashes[f];
                fl.radius += (fl.maxRadius - fl.radius) * 0.18;
                fl.alpha -= 0.045;

                if (fl.alpha <= 0) {
                    flashes.splice(f, 1);
                    continue;
                }

                ctx.save();
                const grad = ctx.createRadialGradient(fl.x, fl.y, 2, fl.x, fl.y, fl.radius);
                grad.addColorStop(0, `rgba(255, 248, 220, ${fl.alpha})`);
                grad.addColorStop(0.45, `rgba(217, 185, 114, ${fl.alpha * 0.55})`);
                grad.addColorStop(1, 'rgba(217, 185, 114, 0)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(fl.x, fl.y, fl.radius, 0, Math.PI * 2);
                ctx.fill();

                ctx.strokeStyle = `rgba(241, 227, 190, ${fl.alpha * 0.7})`;
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                ctx.arc(fl.x, fl.y, fl.radius * 0.85, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();
            }

            // Celebratory cannon smoke & gold-leaf confetti bursts
            for (let j = bursts.length - 1; j >= 0; j -= 1) {
                const b = bursts[j];
                b.x += b.vx;
                b.y += b.vy;
                b.vy += b.gravity;
                b.vx *= b.isSmoke ? 0.96 : 0.985;
                b.rotation += b.rotSpeed;
                b.alpha -= b.decay;

                if (b.alpha <= 0) {
                    bursts.splice(j, 1);
                    continue;
                }

                ctx.save();
                ctx.translate(b.x, b.y);
                ctx.globalAlpha = Math.max(0, b.alpha);
                ctx.fillStyle = b.tint;
                if (b.isSmoke) {
                    b.size += 0.35;
                    ctx.beginPath();
                    ctx.arc(0, 0, b.size, 0, Math.PI * 2);
                    ctx.fill();
                } else {
                    ctx.rotate(b.rotation);
                    ctx.fillRect(-b.size, -b.size * 0.48, b.size * 2, b.size * 0.96);
                }
                ctx.restore();
            }

            rafId = window.requestAnimationFrame(render);
        }

        render();

        return {
            fireHeroCannons(leftRect, rightRect) {
                if (leftRect) {
                    spawnCannonBurst(
                        leftRect.left + leftRect.width * 0.88,
                        leftRect.top + leftRect.height * 0.34,
                        -Math.PI * 0.28
                    );
                }
                if (rightRect) {
                    spawnCannonBurst(
                        rightRect.left + rightRect.width * 0.12,
                        rightRect.top + rightRect.height * 0.34,
                        -Math.PI * 0.72
                    );
                }
            },
            stop() {
                stopped = true;
                if (rafId) window.cancelAnimationFrame(rafId);
                window.removeEventListener('resize', resize);
            }
        };
    }

    const envelopeDust = createGoldDustAnimation(document.getElementById('envelopeCanvas'), {
        count: 42,
        minSize: 1.4,
        maxSize: 3.4,
        minSpeed: 0.14,
        maxSpeed: 0.36,
        minAlpha: 0.18,
        maxAlpha: 0.58,
        primaryColor: '#E5C67E',
        secondaryColor: '#F7E7BE'
    });

    const ambientDust = createGoldDustAnimation(document.getElementById('ambientCanvas'), {
        count: 34,
        minSize: 1.5,
        maxSize: 3.6,
        minSpeed: 0.1,
        maxSpeed: 0.28,
        minAlpha: 0.12,
        maxAlpha: 0.34,
        primaryColor: '#C59B43',
        secondaryColor: '#9E1B24'
    });

    /* -----------------------------------------------------------------
       2. Audio Playback & Smooth Fade-In
       ----------------------------------------------------------------- */
    if (bgAudio) {
        bgAudio.addEventListener('error', () => {
            audioUnavailable = true;
            updateMusicUI(false);
        });
    }

    function updateMusicUI(playing) {
        isPlaying = playing;
        if (!musicToggle || !musicState) return;

        if (playing) {
            musicToggle.classList.add('is-playing');
            musicState.textContent = 'Playing · Tap to pause';
        } else {
            musicToggle.classList.remove('is-playing');
            musicState.textContent = audioUnavailable
                ? 'Music unavailable'
                : 'Paused · Tap to play';
        }
    }

    function fadeInAudio(audioEl, targetVolume = 0.62, durationMs = 1800) {
        audioEl.volume = 0.04;
        const steps = 24;
        const stepTime = durationMs / steps;
        const stepVol = (targetVolume - 0.04) / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += 1;
            const next = Math.min(targetVolume, audioEl.volume + stepVol);
            audioEl.volume = next;
            if (current >= steps || next >= targetVolume) {
                clearInterval(timer);
            }
        }, stepTime);
    }

    function startWeddingSong() {
        if (!bgAudio || audioUnavailable) return;

        const playPromise = bgAudio.play();
        if (playPromise && typeof playPromise.then === 'function') {
            playPromise
                .then(() => {
                    fadeInAudio(bgAudio, 0.62, 1800);
                    updateMusicUI(true);
                })
                .catch(() => {
                    updateMusicUI(false);
                });
        }
    }

    if (musicToggle && bgAudio) {
        musicToggle.addEventListener('click', () => {
            if (audioUnavailable) return;
            if (isPlaying) {
                bgAudio.pause();
                updateMusicUI(false);
            } else {
                startWeddingSong();
            }
        });
    }

    /* -----------------------------------------------------------------
       3. Virtual Envelope Opening Ceremony + Cannon BOOM Salute
       ----------------------------------------------------------------- */
    function playCannonBoomSound() {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            const ctx = new AudioCtx();
            const now = ctx.currentTime;

            // Warm sub-bass cannon thump
            const osc = ctx.createOscillator();
            const oscGain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(92, now);
            osc.frequency.exponentialRampToValueAtTime(28, now + 0.45);
            oscGain.gain.setValueAtTime(0.32, now);
            oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
            osc.connect(oscGain);
            oscGain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.58);

            // Soft low-passed burst
            const bufferSize = Math.floor(ctx.sampleRate * 0.35);
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i += 1) {
                data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.08));
            }
            const noise = ctx.createBufferSource();
            noise.buffer = buffer;
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(340, now);
            const noiseGain = ctx.createGain();
            noiseGain.gain.setValueAtTime(0.24, now);
            noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
            noise.connect(filter);
            filter.connect(noiseGain);
            noiseGain.connect(ctx.destination);
            noise.start(now);
        } catch (e) {
            // Ignore if blocked
        }
    }

    const heroCannons = document.getElementById('heroCannons');
    const heroCannonLeft = document.getElementById('heroCannonLeft');
    const heroCannonRight = document.getElementById('heroCannonRight');
    const inviteCardEl = document.querySelector('.invite-card');

    function triggerCannonBoom() {
        if (heroCannons) {
            heroCannons.classList.remove('is-firing');
            void heroCannons.offsetWidth;
            heroCannons.classList.add('is-firing');
        }
        if (inviteCardEl) {
            inviteCardEl.classList.remove('is-booming');
            void inviteCardEl.offsetWidth;
            inviteCardEl.classList.add('is-booming');
        }
        playCannonBoomSound();
        if (heroCannonLeft && heroCannonRight && typeof ambientDust.fireHeroCannons === 'function') {
            ambientDust.fireHeroCannons(
                heroCannonLeft.getBoundingClientRect(),
                heroCannonRight.getBoundingClientRect()
            );
        }
    }

    if (heroCannonLeft) {
        heroCannonLeft.addEventListener('click', triggerCannonBoom);
    }
    if (heroCannonRight) {
        heroCannonRight.addEventListener('click', triggerCannonBoom);
    }

    function openEnvelope() {
        if (isEnvelopeOpened) return;
        isEnvelopeOpened = true;

        startWeddingSong();

        if (envelopeStage) {
            envelopeStage.classList.add('is-opening');
        }

        setTimeout(() => {
            if (envelopeOverlay) {
                envelopeOverlay.classList.add('is-hidden');
            }
            body.classList.remove('envelope-locked');

            if (musicToggle) {
                musicToggle.classList.add('is-visible');
            }

            // Fire the twin gold cannons on the main invitation card as it reveals!
            setTimeout(triggerCannonBoom, 320);

            setTimeout(() => {
                envelopeDust.stop();
            }, 1200);
        }, 1250);
    }

    if (envelopeStage) {
        envelopeStage.addEventListener('click', openEnvelope);
        envelopeStage.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openEnvelope();
            }
        });
    }
    if (openInviteBtn) openInviteBtn.addEventListener('click', openEnvelope);

    /* -----------------------------------------------------------------
       4. Live Countdown to Sunday, 14 Feb 2027, 2:30 PM AST
       ----------------------------------------------------------------- */
    const weddingTimestamp = new Date('2027-02-14T14:30:00-04:00').getTime();
    const cdDays = document.getElementById('cdDays');
    const cdHours = document.getElementById('cdHours');
    const cdMins = document.getElementById('cdMins');
    const cdSecs = document.getElementById('cdSecs');
    const cdHeading = document.getElementById('cdHeading');

    function padTwo(val) {
        return String(val).padStart(2, '0');
    }

    function updateCountdown() {
        const diff = weddingTimestamp - Date.now();
        if (diff <= 0) {
            if (cdDays) cdDays.textContent = '00';
            if (cdHours) cdHours.textContent = '00';
            if (cdMins) cdMins.textContent = '00';
            if (cdSecs) cdSecs.textContent = '00';
            if (cdHeading) cdHeading.textContent = 'Today We Celebrate Forever';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        if (cdDays) cdDays.textContent = String(days);
        if (cdHours) cdHours.textContent = padTwo(hours);
        if (cdMins) cdMins.textContent = padTwo(mins);
        if (cdSecs) cdSecs.textContent = padTwo(secs);
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    /* -----------------------------------------------------------------
       5. Per-Field One-Tap Copy for Banking Details
       ----------------------------------------------------------------- */
    function copyTextToClipboard(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise((resolve, reject) => {
            const temp = document.createElement('textarea');
            temp.value = text;
            temp.setAttribute('readonly', '');
            temp.style.position = 'fixed';
            temp.style.opacity = '0';
            document.body.appendChild(temp);
            temp.select();
            try {
                document.execCommand('copy');
                resolve();
            } catch (err) {
                reject(err);
            } finally {
                document.body.removeChild(temp);
            }
        });
    }

    const copyButtons = document.querySelectorAll('.field-copy-btn[data-copy-target]');
    copyButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-copy-target');
            const targetEl = targetId ? document.getElementById(targetId) : null;
            if (!targetEl) return;

            const valueToCopy = targetEl.textContent.trim();
            const labelSpan = btn.querySelector('.copy-label');

            copyTextToClipboard(valueToCopy).then(() => {
                btn.classList.add('is-copied');
                if (labelSpan) labelSpan.textContent = 'Copied';

                setTimeout(() => {
                    btn.classList.remove('is-copied');
                    if (labelSpan) labelSpan.textContent = 'Copy';
                }, 2000);
            });
        });
    });

    /* -----------------------------------------------------------------
       6. Save to Calendar (.ics download)
       ----------------------------------------------------------------- */
    const addCalendarBtn = document.getElementById('addCalendarBtn');
    if (addCalendarBtn) {
        addCalendarBtn.addEventListener('click', () => {
            const ics = [
                'BEGIN:VCALENDAR',
                'VERSION:2.0',
                'PRODID:-//CaribbeanCodeStudios//Rajesh & Matika Wedding//EN',
                'BEGIN:VEVENT',
                'UID:rajesh-matika-wedding-20270214@caribbeancodestudios.com',
                'DTSTAMP:20261205T000000Z',
                'DTSTART:20270214T183000Z',
                'DTEND:20270215T030000Z',
                'SUMMARY:Wedding & Reception of Rajesh Maharajh & Matika Joseph',
                'LOCATION:CrewsInn Hotel & Yachting Centre, Chaguaramas, Trinidad & Tobago',
                'DESCRIPTION:2:30 PM Guest Arrival | 3:00 PM Ceremony | 3:30 PM Photos & Cocktail Hour | 4:30 PM Reception | 5:30 PM Dinner | 6:30 PM Cake Cutting, Bouquet Toss & Games | 7:00 PM Dancing. Dress Code: Formal.',
                'END:VEVENT',
                'END:VCALENDAR'
            ].join('\r\n');

            const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Rajesh-and-Matika-Wedding.ics';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    }

    /* -----------------------------------------------------------------
       7. Interactive RSVP Form (WhatsApp Routing by Side + Netlify Backup)
       ----------------------------------------------------------------- */
    const rsvpForm = document.getElementById('rsvpForm');
    const rsvpConfirmation = document.getElementById('rsvpConfirmation');
    const rsvpConfirmMsg = document.getElementById('rsvpConfirmMsg');
    const rsvpWaFallback = document.getElementById('rsvpWaFallback');
    const attendingFields = document.getElementById('attendingFields');
    const attendanceInputs = document.querySelectorAll('input[name="attendance"]');
    const rsvpSubmitBtn = document.getElementById('rsvpSubmitBtn');

    function toggleAttendingFields() {
        const chosen = document.querySelector('input[name="attendance"]:checked');
        if (!attendingFields || !chosen) return;
        if (chosen.value === 'Regretfully Declines') {
            attendingFields.classList.add('hidden-field');
        } else {
            attendingFields.classList.remove('hidden-field');
        }
    }

    attendanceInputs.forEach((input) => input.addEventListener('change', toggleAttendingFields));
    toggleAttendingFields();

    function buildWhatsAppUrl(data, waNumber) {
        const guestName = (data.get('guest-name') || '').toString().trim();
        const side = (data.get('rsvp-side') || '').toString().trim();
        const attendance = (data.get('attendance') || '').toString().trim();
        const guestCount = (data.get('guest-count') || '1').toString().trim();
        const dietary = (data.get('dietary') || '').toString().trim();
        const phone = (data.get('phone') || '').toString().trim();
        const wishes = (data.get('message') || '').toString().trim();

        const lines = [
            '*Wedding RSVP — Rajesh & Matika (14 Feb 2027)*',
            '',
            `*Guest:* ${guestName}`,
            `*Side:* ${side}`,
            `*Response:* ${attendance}`
        ];

        if (attendance !== 'Regretfully Declines') {
            lines.push(`*Guests Attending:* ${guestCount}`);
            if (dietary) lines.push(`*Dietary / Allergies:* ${dietary}`);
        }

        if (phone) lines.push(`*Contact:* ${phone}`);
        if (wishes) lines.push(`*Note / Song Request:* ${wishes}`);

        return `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    }

    if (rsvpForm) {
        rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const data = new FormData(rsvpForm);
            const guestName = (data.get('guest-name') || '').toString().trim();
            const attendance = (data.get('attendance') || '').toString();
            const selectedSideInput = document.querySelector('input[name="rsvp-side"]:checked');
            const waNumber = (selectedSideInput && selectedSideInput.getAttribute('data-wa')) || '18683590463';
            const sideLabel = (data.get('rsvp-side') || "the couple's side").toString();

            const waUrl = buildWhatsAppUrl(data, waNumber);

            if (rsvpSubmitBtn) {
                rsvpSubmitBtn.disabled = true;
                rsvpSubmitBtn.textContent = 'Opening WhatsApp...';
            }

            // Open WhatsApp immediately within user gesture so mobile browsers don't block it
            window.open(waUrl, '_blank', 'noopener');

            // Background Netlify Forms backup submission
            const encoded = new URLSearchParams();
            data.forEach((val, key) => encoded.append(key, val.toString()));
            fetch('/rajesh-and-matika/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: encoded.toString()
            }).catch(() => {});

            showConfirmation(guestName, attendance, sideLabel, waUrl);
        });
    }

    function showConfirmation(name, attendance, sideLabel, waUrl) {
        if (rsvpForm) rsvpForm.classList.add('hidden-field');
        if (rsvpWaFallback && waUrl) {
            rsvpWaFallback.href = waUrl;
        }
        if (rsvpConfirmMsg) {
            rsvpConfirmMsg.textContent =
                attendance === 'Regretfully Declines'
                    ? `Thank you for letting us know, ${name || 'dear friend'}. Your RSVP message for ${sideLabel} is ready on WhatsApp — tap below if it didn't open automatically.`
                    : `Thank you, ${name || 'dear guest'}! Your RSVP message for ${sideLabel} is ready on WhatsApp — tap below if it didn't open automatically.`;
        }
        if (rsvpConfirmation) rsvpConfirmation.classList.add('is-visible');
    }

    /* -----------------------------------------------------------------
       8. Subtle Editorial Scroll Reveal
       ----------------------------------------------------------------- */
    const revealNodes = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );
        revealNodes.forEach((node) => observer.observe(node));
    } else {
        revealNodes.forEach((node) => node.classList.add('is-visible'));
    }

    /* -----------------------------------------------------------------
       9. Gold Scroll Progress Hairline
       ----------------------------------------------------------------- */
    const progressEl = document.getElementById('scrollProgress');
    if (progressEl) {
        const updateProgress = () => {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const docHeight =
                document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
            progressEl.style.width = `${pct}%`;
        };
        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
    }
});
