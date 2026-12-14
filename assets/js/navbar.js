(function () {
    const isSubPage = window.location.pathname.includes('/pages/');
    const basePath = isSubPage ? '../' : '';
    const currentPage = window.location.pathname.split('/').pop().toLowerCase() || 'index.html';
    const navItems = [
        { text: '首頁', url: 'index.html' },
        { text: '彬昊影片專區', url: 'pages/hao-hanbin.html' },
        { text: '尼尼們', url: 'pages/ninis.html' },
        { text: '歌曲應援', url: 'pages/songs.html' },
        { text: '精選貼文', url: 'pages/featured.html' }
    ];

    document.addEventListener('DOMContentLoaded', function () {
        const container = document.getElementById('navbar-container');
        if (!container) return;

        container.innerHTML = `
            <button class="nav-toggle" type="button" aria-label="開啟導覽選單"
                    aria-expanded="false" aria-controls="site-navigation">
                <span></span><span></span><span></span>
            </button>
            <nav class="site-nav" id="site-navigation" aria-label="主要導覽">
                <div class="site-nav-heading">
                    <span>MENU</span>
                    <button class="nav-close" type="button" aria-label="關閉導覽選單">×</button>
                </div>
                <div class="site-nav-links">
                    ${navItems.map(item => {
                        const targetPage = item.url.split('/').pop().toLowerCase();
                        return `<a href="${basePath}${item.url}" ${currentPage === targetPage ? 'aria-current="page"' : ''}>${item.text}</a>`;
                    }).join('')}
                </div>
            </nav>
        `;

        const toggle = container.querySelector('.nav-toggle');
        const nav = container.querySelector('.site-nav');
        const closeButton = container.querySelector('.nav-close');

        // 將選單與漢堡按鈕移到頁面層之外，確保選單能藏在內容卡片下方。
        document.body.append(toggle, nav);
        const shell = document.createElement('div');
        shell.className = 'page-shell';
        const scripts = Array.from(document.body.querySelectorAll(':scope > script'));
        Array.from(document.body.children).forEach(node => {
            if (node !== toggle && node !== nav && !scripts.includes(node)) shell.appendChild(node);
        });
        document.body.insertBefore(shell, document.body.firstChild);

        function setMenuOpen(open) {
            document.body.classList.toggle('nav-open', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
        }

        toggle.addEventListener('click', () => setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true'));
        closeButton.addEventListener('click', () => setMenuOpen(false));
        shell.addEventListener('click', () => {
            if (document.body.classList.contains('nav-open')) setMenuOpen(false);
        });
        nav.querySelectorAll('.site-nav-links a').forEach(link => link.addEventListener('click', () => setMenuOpen(false)));
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') setMenuOpen(false);
        });
    });
})();