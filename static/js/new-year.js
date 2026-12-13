(() => {
    'use strict';

    function initNewYearDecor() {

        if (document.getElementById('ny-decor')) return;

        const decor = document.createElement('div');
        decor.id = 'ny-decor';
        decor.setAttribute('aria-hidden', 'true');

        // SVG с золотыми оленями и санями
        const deerSVG = `
        <svg viewBox="0 0 590 125"
             xmlns="http://www.w3.org/2000/svg">

            <defs>
                <linearGradient id="ny-gold" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#fff0bd"/>
                    <stop offset="45%" stop-color="#d8ad61"/>
                    <stop offset="100%" stop-color="#98703a"/>
                </linearGradient>

                <g id="ny-deer" fill="url(#ny-gold)"
                   stroke="#a47b3f" stroke-width="1.2"
                   stroke-linejoin="round">

                    <!-- Туловище -->
                    <path d="M12 42 Q25 26 57 30
                             Q76 31 84 41
                             Q82 51 64 53
                             L23 52 Q9 51 12 42Z"/>

                    <!-- Шея -->
                    <path d="M70 38 L85 17
                             L101 19 L95 45 L83 51Z"/>

                    <!-- Голова -->
                    <path d="M87 19 Q90 5 106 9
                             L116 16 L114 28
                             L101 30 L91 27Z"/>

                    <!-- Ухо и морда -->
                    <path d="M103 12 L113 5 L109 19Z"/>
                    <circle cx="109" cy="17" r="2" fill="#573e25"/>

                    <!-- Рога -->
                    <path d="M100 10 Q91 -1 88 -8
                             M94 3 L101 -4
                             M101 10 Q106 -3 116 -8
                             M108 1 L116 0"
                          fill="none" stroke="#d8ad61"
                          stroke-width="3.5" stroke-linecap="round"/>

                    <!-- Ноги -->
                    <path d="M22 49 L19 75
                             M39 51 L43 76
                             M64 51 L68 76
                             M78 47 L84 72"
                          fill="none" stroke="url(#ny-gold)"
                          stroke-width="7" stroke-linecap="round"/>

                    <!-- Хвост -->
                    <path d="M13 38 Q2 34 3 26"
                          fill="none" stroke="#d8ad61"
                          stroke-width="3" stroke-linecap="round"/>

                </g>
            </defs>

            <!-- Сани -->
            <g fill="url(#ny-gold)" stroke="#a47b3f"
               stroke-width="1.5" stroke-linejoin="round">

                <path d="M5 72 Q32 53 90 61
                         L126 75 L116 96
                         L38 96 Q14 94 5 72Z"/>

                <path d="M14 99 Q65 119 130 102"
                      fill="none" stroke="#c49a55"
                      stroke-width="5"/>

                <path d="M40 60 L40 37 L91 37 L110 61Z"/>
                <path d="M47 36 L47 22 L86 22 L86 36Z"/>

                <path d="M9 115 Q70 131 140 114"
                      fill="none" stroke="#d8ad61"
                      stroke-width="4"/>

            </g>

            <!-- Упряжка -->
            <g fill="none" stroke="#cba35f" stroke-width="2.5">
                <path d="M120 76 L168 72"/>
                <path d="M258 72 L289 72"/>
                <path d="M378 72 L409 72"/>
            </g>

            <!-- Олени -->
            <use href="#ny-deer" x="160" y="12"/>
            <use href="#ny-deer" x="285" y="12"/>
            <use href="#ny-deer" x="410" y="12"/>

        </svg>
        `;

        const sleigh = document.createElement('div');
        sleigh.className = 'ny-sleigh';
        sleigh.innerHTML = deerSVG;

        // Золотые, розовые и голубые шары
        const ornaments = document.createElement('div');
        ornaments.className = 'ny-ornaments';

        ornaments.innerHTML = `
            <div class="ny-bauble ny-gold ny-ball-1">
                <span class="ny-string"></span>
                <span class="ny-cap"></span>
                <span class="ny-orb"></span>
            </div>

            <div class="ny-bauble ny-rose ny-ball-2">
                <span class="ny-string"></span>
                <span class="ny-cap"></span>
                <span class="ny-orb"></span>
            </div>

            <div class="ny-bauble ny-blue ny-ball-3">
                <span class="ny-string"></span>
                <span class="ny-cap"></span>
                <span class="ny-orb"></span>
            </div>
        `;

        decor.appendChild(sleigh);
        decor.appendChild(ornaments);
        document.body.appendChild(decor);

        // Пролёт оленей
        function launchSleigh() {

            if (document.hidden) return;

            sleigh.classList.remove('is-flying');

            // Перезапуск CSS-анимации
            void sleigh.offsetWidth;

            sleigh.classList.add('is-flying');
        }

        // Повторный запуск через случайный интервал
        function scheduleSleigh() {

            const delay = 50000 + Math.random() * 20000;

            setTimeout(() => {
                if (!document.hidden) {
                    launchSleigh();
                }

                scheduleSleigh();
            }, delay);
        }

        // Первый пролёт после загрузки страницы
        setTimeout(() => {
            launchSleigh();
            scheduleSleigh();
        }, 4000);

    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initNewYearDecor);
    } else {
        initNewYearDecor();
    }

})();
