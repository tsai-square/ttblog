(function () {
    const isSubPage = window.location.pathname.includes('/pages/');
    const basePath = isSubPage ? '../' : '';

    const currentPage = window.location.pathname
        .split('/')
        .pop()
        .toLowerCase() || 'index.html';

    const navItems = [
        { text: '首頁', url: 'index.html' },
        { text: '彬昊影片專區', url: 'pages/hao-hanbin.html' },
        { text: '尼尼們', url: 'pages/ninis.html' },
        { text: '歌曲應援', url: 'pages/songs.html' },
        { text: '精選貼文', url: 'pages/featured.html' },
        { text: 'Crochet', url: 'pages/crochet.html' },
        { text: 'Crochet', url: 'pages/crochet.html' }
    ];

    document.addEventListener('DOMContentLoaded', function () {
        const container = document.getElementById('navbar-container');
        if (!container) return;

        container.innerHTML = `
            <button class="nav-toggle" type="button"
                    aria-label="開啟導覽選單" aria-expanded="false"
                    aria-controls="site-navigation">
                <span></span><span></span><span></span>
            </button>
            <button class="nav-backdrop" type="button"
                    aria-label="關閉導覽選單" tabindex="-1"></button>
            <nav class="site-nav" id="site-navigation" aria-label="主要導覽">
                <div class="site-nav-heading">
                    <span>MENU</span>
                    <button class="nav-close" type="button" aria-label="關閉導覽選單">×</button>
                </div>
                <div class="site-nav-links">
                    ${navItems.map(item => {
                        const targetPage = item.url.split('/').pop().toLowerCase();
                        const isActive = currentPage === targetPage;
                        return `<a href="${basePath}${item.url}" ${isActive ? 'aria-current="page"' : ''}>${item.text}</a>`;
                    }).join('')}
                </div>
            </nav>
        `;

        const toggle = container.querySelector('.nav-toggle');
        const closeButton = container.querySelector('.nav-close');
        const backdrop = container.querySelector('.nav-backdrop');

        function setMenuOpen(open) {
            document.body.classList.toggle('nav-open', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
        }

        toggle.addEventListener('click', function () {
            setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
        });
        closeButton.addEventListener('click', function () { setMenuOpen(false); });
        backdrop.addEventListener('click', function () { setMenuOpen(false); });
        container.querySelectorAll('.site-nav-links a').forEach(link => {
            link.addEventListener('click', function () { setMenuOpen(false); });
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') setMenuOpen(false);
        });
    });
})();
