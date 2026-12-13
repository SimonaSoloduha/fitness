(() => {
    'use strict';

    /* ==========================================
       SIMONA SOLODUHA — ROYAL CHRISTMAS
       Reindeer, sleigh, baubles and gold sparkles
       ========================================== */

    const REINDEER_GIF = '/static/images/christmas-reindeer.gif';

    // Не запускаем декор повторно
    if (window.__simonaNewYearDecorInitialized) return;

    window.__simonaNewYearDecorInitialized = true;

    const reducedMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;


    /* ==========================================
       CREATE CHRISTMAS BAUBLE
       ========================================== */

    function createBauble(config) {

        const bauble = document.createElement('div');

        bauble.className =
            'ny-bauble ny-bauble--' + config.tone;

        bauble.style.setProperty(
            '--ny-x',
            config.x + 'px'
        );

        bauble.style.setProperty(
            '--ny-drop',
            config.drop + 'px'
        );

        bauble.style.setProperty(
            '--ny-size',
            config.size + 'px'
        );

        bauble.style.setProperty(
            '--ny-delay',
            config.delay + 's'
        );

        bauble.style.setProperty(
            '--ny-duration',
            config.duration + 's'
        );

        bauble.innerHTML = `
            <span class="ny-bauble__cord"></span>
            <span class="ny-bauble__cap"></span>
            <span class="ny-bauble__sphere"></span>
        `;

        return bauble;
    }


    /* ==========================================
       DETECT HEADER AND MENU HEIGHT
       ========================================== */

    function getSafeTop() {

        const selectors = [
            'header',
            '.site-header',
            '#header',
            '.navbar',
            '.announcement-bar',
            '.alert',
            '[role="alert"]'
        ];

        let bottom = 0;

        const elements = document.querySelectorAll(
            selectors.join(', ')
        );

        elements.forEach(element => {

            const rect = element.getBoundingClientRect();
            const style = window.getComputedStyle(element);

            // Игнорируем невидимые элементы и элементы вне экрана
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

        // Минимальный отступ от верхней части страницы
        return Math.max(
            155,
            Math.min(290, Math.ceil(bottom + 14))
        );
    }


    /* ==========================================
       INITIALIZATION
       ========================================== */

    function initNewYearDecor() {

        if (!document.body) return;

        if (document.getElementById('ny-decor')) return;


        /* --------------------------------------
           MAIN DECOR CONTAINER
           -------------------------------------- */

        const decor = document.createElement('div');

        decor.id = 'ny-decor';

        decor.setAttribute('aria-hidden', 'true');


        /* --------------------------------------
           REINDEER AND SLEIGH
           -------------------------------------- */

        const sleigh = document.createElement('div');

        sleigh.className = 'ny-sleigh';

        const reindeerImage = document.createElement('img');

        reindeerImage.src = REINDEER_GIF;

        reindeerImage.alt = '';

        reindeerImage.draggable = false;

        reindeerImage.decoding = 'async';

        // Контроль загрузки GIF
        reindeerImage.addEventListener('error', () => {

            console.error(
                'Christmas reindeer GIF not found:',
                REINDEER_GIF
            );

            sleigh.remove();

        }, { once: true });

        sleigh.appendChild(reindeerImage);


        /* --------------------------------------
           FIVE ROYAL CHRISTMAS BAUBLES
           -------------------------------------- */

        const ornaments = document.createElement('div');

        ornaments.className = 'ny-ornaments';


        const baubleConfigs = [

            // Золотой
            {
                tone: 'gold',
                x: 4,
                drop: 26,
                size: 43,
                delay: -0.5,
                duration: 4.8
            },

            // Розовое золото
            {
                tone: 'rose',
                x: 62,
                drop: 62,
                size: 49,
                delay: -1.4,
                duration: 5.3
            },

            // Рубиновый
            {
                tone: 'ruby',
                x: 124,
                drop: 12,
                size: 39,
                delay: -2.0,
                duration: 4.6
            },

            // Шампань
            {
                tone: 'champagne',
                x: 184,
                drop: 46,
                size: 46,
                delay: -0.9,
                duration: 5.1
            },

            // Голубой с серебристым отливом
            {
                tone: 'ice',
                x: 244,
                drop: 18,
                size: 38,
                delay: -2.6,
                duration: 4.9
            }

        ];


        baubleConfigs.forEach(config => {

            const bauble = createBauble(config);

            ornaments.appendChild(bauble);

        });


        /* --------------------------------------
           GOLDEN SPARKLES
           -------------------------------------- */

        const sparkles = document.createElement('div');

        sparkles.className = 'ny-ornament-sparkles';

        sparkles.innerHTML = `
            <span class="ny-twinkle ny-twinkle--one"></span>
            <span class="ny-twinkle ny-twinkle--two"></span>
            <span class="ny-twinkle ny-twinkle--three"></span>
        `;

        ornaments.appendChild(sparkles);


        /* --------------------------------------
           ADD ELEMENTS TO PAGE
           -------------------------------------- */

        if (!reducedMotion) {
            decor.appendChild(sleigh);
        }

        decor.appendChild(ornaments);

        document.body.appendChild(decor);


        /* ======================================
           SAFE POSITION BELOW WEBSITE MENU
           ====================================== */

        function updateSafeTop() {

            const safeTop = getSafeTop();

            decor.style.setProperty(
                '--ny-safe-top',
                safeTop + 'px'
            );

        }

        updateSafeTop();

        window.requestAnimationFrame(updateSafeTop);

        window.setTimeout(updateSafeTop, 350);

        window.setTimeout(updateSafeTop, 1000);


        // Обновление позиции при изменении размера
        let resizeFrame = null;

        window.addEventListener('resize', () => {

            if (resizeFrame) {
                window.cancelAnimationFrame(resizeFrame);
            }

            resizeFrame = window.requestAnimationFrame(
                updateSafeTop
            );

        }, { passive: true });


        // Обновление при прокрутке, включая sticky-меню
        let scrollFrame = null;

        window.addEventListener('scroll', () => {

            if (scrollFrame) {
                window.cancelAnimationFrame(scrollFrame);
            }

            scrollFrame = window.requestAnimationFrame(
                updateSafeTop
            );

        }, { passive: true });


        /* ======================================
           REINDEER FLIGHT ANIMATION
           ====================================== */

        if (reducedMotion) return;


        function launchSleigh() {

            // Не запускаем анимацию в скрытой вкладке
            if (document.hidden) return;

            // Если GIF не загрузился — не запускаем
            if (!reindeerImage.complete ||
                reindeerImage.naturalWidth === 0) {
                return;
            }

            sleigh.classList.remove('is-flying');

            // Перезапуск CSS-анимации
            void sleigh.offsetWidth;

            sleigh.classList.add('is-flying');

        }


        /* ======================================
           REPEAT FLIGHT EVERY 55–75 SECONDS
           ====================================== */

        function scheduleNextSleigh() {

            const delay = 55000 + Math.random() * 20000;

            window.setTimeout(() => {

                if (!document.hidden) {
                    launchSleigh();
                }

                scheduleNextSleigh();

            }, delay);

        }


        /* ======================================
           FIRST FLIGHT AFTER 6 SECONDS
           ====================================== */

        function startImmediately() {
            if (!document.hidden) {
                launchSleigh();
            }

            scheduleNextSleigh();
        }

        if (reindeerImage.complete && reindeerImage.naturalWidth > 0) {
            startImmediately();
        } else {
            reindeerImage.addEventListener('load', startImmediately, {
                once: true
            });
        }

    }


    /* ==========================================
       START AFTER DOM IS READY
       ========================================== */

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            initNewYearDecor,
            { once: true }
        );

    } else {

        initNewYearDecor();

    }

})();
