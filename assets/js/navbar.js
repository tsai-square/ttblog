
(function () {
    const isSubPage = window.location.pathname.includes('/pages/');
    const basePath = isSubPage ? '../' : '';

    // 取得目前頁面檔名
    const currentPage = window.location.pathname
        .split('/')
        .pop()
        .toLowerCase() || 'index.html';

    const navItems = [
        { text: '首頁', url: 'index.html' },
        { text: '彬昊影片專區', url: 'pages/hao-hanbin.html' },
        { text: '尼尼們', url: 'pages/ninis.html' },
        { text: '歌曲應援', url: 'pages/songs.html' },
        { text: '精選貼文', url: 'pages/featured.html' }
    ];

    const navHTML = `
        <nav class="site-nav">
            ${navItems.map(item => {
                const targetPage = item.url.split('/').pop().toLowerCase();
                const isActive = currentPage === targetPage;

                return `
                    <a href="${basePath}${item.url}"
                       ${isActive ? 'aria-current="page"' : ''}>
                        ${item.text}
                    </a>
                `;
            }).join('')}
        </nav>
    `;

    document.addEventListener('DOMContentLoaded', function () {
        const container = document.getElementById('navbar-container');

        if (container) {
            container.innerHTML = navHTML;
        }
    });
})();
