(() => {
    'use strict';

    // Защита от повторной инициализации
    if (window.__simonaNewYearDecorInitialized) return;
    window.__simonaNewYearDecorInitialized = true;

    const REINDEER_GIF = '/static/images/christmas-reindeer.gif';

    const REDUCED_MOTION = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Создание ёлочного шара
    function createBauble({ tone, x, drop, size, delay, duration }) {
        const bauble = document.createElement('div');

        bauble.className = `ny-bauble ny-bauble--${tone}`;

        bauble.style.setProperty('--ny-x', `${x}px`);
        bauble.style.setProperty('--ny-drop', `${drop}px`);
        bauble.style.setProperty('--ny-size', `${size}px`);
        bauble.style.setProperty('--ny-delay', `${delay}s`);
        bauble.style.setProperty('--ny-duration', `${duration}s`);

        bauble.innerHTML = `
            <span class="ny-bauble__cord"></span>
            <span class="ny-bauble__cap"></span>
            <span class="ny-bauble__sphere"></span>
        `;

        return bauble;
    }

    // Определяем нижнюю границу меню и уведомлений
    function getSafeTop() {
        const selectors = [
            'header',
            '.site-header',
            '#header',
            '.navbar',
            '.announcement-bar',
            '.alert'
        ];

        let bottom = 0;

        const elements = document.querySelectorAll(
            selectors.join(',')
        );

        elements.forEach((element) => {
            const rect = element.getBoundingClientRect();
            const style = window.getComputedStyle(element);

            if (
                rect.width < window.innerWidth * 0.5 ||
                rect.height < 1 ||
                rect.height > 260 ||
                rect.top > 220 ||
                rect.bottom <= 0 ||
                style.display === 'none' ||
                style.visibility === 'hidden'
            ) {
                return;
            }

            bottom = Math.max(bottom, rect.bottom);
        });

        return Math.max(
            155,
            Math.min(290, Math.ceil(bottom + 14))
        );
    }

    function init() {
        if (!document.body || document.getElementById('ny-decor')) {
            return;
        }

        // Общий декоративный слой
        const decor = document.createElement('div');

        decor.id = 'ny-decor';
        decor.setAttribute('aria-hidden', 'true');

        // Олени и сани из анимированного GIF
        const sleigh = document.createElement('div');

        sleigh.className = 'ny-sleigh';

        const reindeerImage = document.createElement('img');

        reindeerImage.src = `${REINDEER_GIF}?v=2`;
        reindeerImage.alt = '';
        reindeerImage.draggable = false;
        reindeerImage.decoding = 'async';

        sleigh.appendChild(reindeerImage);

        // Пять шаров Royal Christmas
        const ornaments = document.createElement('div');

        ornaments.className = 'ny-ornaments';

        const baubles = [
            {
                tone: 'gold',
                x: 4,
                drop: 26,
                size: 43,
                delay: -0.5,
                duration: 4.8
            },
            {
                tone: 'rose',
                x: 62,
                drop: 62,
                size: 49,
                delay: -1.4,
                duration: 5.3
            },
            {
                tone: 'ruby',
                x: 124,
                drop: 12,
                size: 39,
                delay: -2.0,
                duration: 4.6
            },
            {
                tone: 'champagne',
                x: 184,
                drop: 46,
                size: 46,
                delay: -0.9,
                duration: 5.1
            },
            {
                tone: 'ice',
                x: 244,
                drop: 18,
                size: 38,
                delay: -2.6,
                duration: 4.9
            }
        ];

        baubles.forEach((config) => {
            ornaments.appendChild(createBauble(config));
        });

        // Золотые мерцающие блики
        const sparkles = document.createElement('div');

        sparkles.className = 'ny-ornament-sparkles';

        sparkles.innerHTML = `
            <span class="ny-twinkle ny-twinkle--one"></span>
            <span class="ny-twinkle ny-twinkle--two"></span>
            <span class="ny-twinkle ny-twinkle--three"></span>
        `;

        ornaments.appendChild(sparkles);

        if (!REDUCED_MOTION) {
            decor.appendChild(sleigh);
        }

        decor.appendChild(ornaments);

        document.body.appendChild(decor);

        // Размещаем декор ниже меню
        function updateSafeTop() {
            decor.style.setProperty(
                '--ny-safe-top',
                `${getSafeTop()}px`
            );
        }

        updateSafeTop();

        window.requestAnimationFrame(updateSafeTop);

        window.setTimeout(updateSafeTop, 350);
        window.setTimeout(updateSafeTop, 1000);

        let resizeFrame = null;

        window.addEventListener('resize', () => {
            if (resizeFrame) {
                window.cancelAnimationFrame(resizeFrame);
            }

            resizeFrame = window.requestAnimationFrame(updateSafeTop);
        }, { passive: true });

        if (REDUCED_MOTION) return;

        // Запуск пролёта оленей
        function launchSleigh() {
            if (document.hidden) return;

            sleigh.classList.remove('is-flying');

            // Перезапуск CSS-анимации
            void sleigh.offsetWidth;

            sleigh.classList.add('is-flying');
        }

        // Повторный запуск через 55–75 секунд
        function scheduleNextSleigh() {
            const delay = 55000 + Math.random() * 20000;

            window.setTimeout(() => {
                if (!document.hidden) {
                    launchSleigh();
                }

                scheduleNextSleigh();
            }, delay);
        }

        // Первый пролёт через 6 секунд
        window.setTimeout(() => {
            if (!document.hidden) {
                launchSleigh();
            }

            scheduleNextSleigh();
        }, 6000);
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            init,
            { once: true }
        );
    } else {
        init();
    }

})();
