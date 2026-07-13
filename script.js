        (function () {
            const key = 'medicine_chest_deadline_24h';
            let deadline = localStorage.getItem(key);
            if (!deadline || isNaN(Number(deadline)) || Number(deadline) < Date.now()) {
                deadline = String(Date.now() + 24 * 60 * 60 * 1000);
                localStorage.setItem(key, deadline);
            }
            deadline = Number(deadline);
            const pairs = [
                ['days', 'hours', 'minutes', 'seconds'],
                ['days2', 'hours2', 'minutes2', 'seconds2']
            ];
            function pad(n) { return String(n).padStart(2, '0'); }
            function tick() {
                const now = Date.now();
                let diff = Math.max(0, deadline - now);
                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                diff -= days * (1000 * 60 * 60 * 24);
                const hours = Math.floor(diff / (1000 * 60 * 60));
                diff -= hours * (1000 * 60 * 60);
                const minutes = Math.floor(diff / (1000 * 60));
                diff -= minutes * (1000 * 60);
                const seconds = Math.floor(diff / 1000);
                pairs.forEach(ids => {
                    const [d, h, m, s] = ids.map(id => document.getElementById(id));
                    if (d) d.textContent = pad(days);
                    if (h) h.textContent = pad(hours);
                    if (m) m.textContent = pad(minutes);
                    if (s) s.textContent = pad(seconds);
                });
            }
            tick();
            setInterval(tick, 1000);
        })();

        (function () {
            var items = document.querySelectorAll('.aksp-faq details');

            items.forEach(function (details) {
                var summary = details.querySelector('summary');
                var answer = details.querySelector('.aksp-faq-answer');
                if (!summary || !answer) return;

                var animation = null;

                function expand() {
                    details.style.overflow = 'hidden';
                    var startHeight = summary.offsetHeight;
                    details.open = true;
                    var endHeight = summary.offsetHeight + answer.offsetHeight;

                    if (animation) animation.cancel();
                    animation = details.animate(
                        { height: [startHeight + 'px', endHeight + 'px'] },
                        { duration: 260, easing: 'ease' }
                    );
                    animation.onfinish = function () {
                        details.style.overflow = '';
                        details.style.height = '';
                    };
                }

                function collapse() {
                    details.style.overflow = 'hidden';
                    var startHeight = summary.offsetHeight + answer.offsetHeight;
                    var endHeight = summary.offsetHeight;

                    if (animation) animation.cancel();
                    animation = details.animate(
                        { height: [startHeight + 'px', endHeight + 'px'] },
                        { duration: 220, easing: 'ease' }
                    );
                    animation.onfinish = function () {
                        details.open = false;
                        details.style.overflow = '';
                        details.style.height = '';
                    };
                }

                summary.addEventListener('click', function (event) {
                    event.preventDefault();
                    if (details.open) {
                        collapse();
                    } else {
                        items.forEach(function (other) {
                            if (other !== details && other.open) {
                                other.querySelector('summary').click();
                            }
                        });
                        expand();
                    }
                });
            });
        })();

        (function () {
            var selector = '.aksp-badge, .aksp-title, .aksp-lead, .aksp-card, .aksp-lesson, .aksp-faq details, .aksp-access, .aksp-final-inner, .aksp-offer-card, .aksp-path';
            var elements = Array.prototype.slice.call(document.querySelectorAll(selector));
            if (!elements.length) return;

            var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            elements.forEach(function (el) {
                el.classList.add('aksp-reveal');
                if (reduceMotion) el.classList.add('is-visible');
            });

            if (reduceMotion) return;

            var parentCounts = new WeakMap();
            elements.forEach(function (el) {
                var parent = el.parentElement;
                var count = parentCounts.get(parent) || 0;
                parentCounts.set(parent, count + 1);
                el.style.transitionDelay = (count % 4) * 80 + 'ms';
            });

            var observer = new IntersectionObserver(
                function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            observer.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12, rootMargin: '0px 0px -10% 0px' }
            );

            elements.forEach(function (el) {
                observer.observe(el);
            });
        })();
