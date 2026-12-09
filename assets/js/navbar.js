
(function () {
    const isSubPage = window.location.pathname.includes('/pages/');
    const basePath = isSubPage ? '../' : '';

    const navItems = [
        { text: '首頁', url: 'index.html' },
        { text: '彬昊影片專區', url: 'pages/hao-hanbin.html' },
        { text: '尼尼們', url: 'pages/ninis.html' },
        { text: '歌曲應援', url: 'pages/songs.html' },
        { text: '精選貼文', url: 'pages/featured.html' } 
    ];

    const navHTML = `
        <nav class="main-navbar">
            <div class="navbar-inner">
                ${navItems.map(item => `
                    <a href="${basePath}${item.url}">
                        ${item.text}
                    </a>
                `).join('')}
            </div>
        </nav>
    `;

    document.addEventListener('DOMContentLoaded', function () {
        const container = document.getElementById('navbar-container');

        if (container) {
            container.innerHTML = navHTML;
        }
    });
})();
