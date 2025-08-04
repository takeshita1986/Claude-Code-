// Theme Toggle Functionality
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.applyTheme(this.theme);
        this.bindEvents();
    }

    bindEvents() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // System theme change detection
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
                if (this.theme === 'auto') {
                    this.applyTheme('auto');
                }
            });
        }
    }

    toggleTheme() {
        const themes = ['light', 'dark'];
        const currentIndex = themes.indexOf(this.theme);
        const nextIndex = (currentIndex + 1) % themes.length;
        const newTheme = themes[nextIndex];
        
        this.setTheme(newTheme);
    }

    setTheme(theme) {
        this.theme = theme;
        localStorage.setItem('theme', theme);
        this.applyTheme(theme);
    }

    applyTheme(theme) {
        const root = document.documentElement;
        const themeToggle = document.getElementById('theme-toggle');
        
        if (theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            root.setAttribute('data-theme', 'dark');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            }
        } else {
            root.setAttribute('data-theme', 'light');
            if (themeToggle) {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            }
        }
    }
}

// Search Functionality
class SearchManager {
    constructor() {
        this.searchBtn = document.querySelector('.search-btn');
        this.searchModal = null;
        this.init();
    }

    init() {
        this.createSearchModal();
        this.bindEvents();
    }

    createSearchModal() {
        // Create search modal HTML
        const modalHTML = `
        <div id="search-modal" class="search-modal">
            <div class="search-modal-backdrop"></div>
            <div class="search-modal-content">
                <div class="search-header">
                    <input type="text" id="search-input" placeholder="記事を検索..." class="search-input">
                    <button class="search-close" aria-label="閉じる">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="search-results" id="search-results">
                    <div class="search-suggestions">
                        <h4>人気の検索キーワード</h4>
                        <div class="search-tags">
                            <span class="search-tag">Claude Code インストール</span>
                            <span class="search-tag">AI 開発</span>
                            <span class="search-tag">プロンプト 書き方</span>
                            <span class="search-tag">Git 連携</span>
                            <span class="search-tag">チーム開発</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.searchModal = document.getElementById('search-modal');
    }

    bindEvents() {
        if (this.searchBtn) {
            this.searchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.openSearchModal();
            });
        }

        // Search modal events
        if (this.searchModal) {
            const closeBtn = this.searchModal.querySelector('.search-close');
            const backdrop = this.searchModal.querySelector('.search-modal-backdrop');
            const searchInput = this.searchModal.querySelector('#search-input');

            closeBtn?.addEventListener('click', () => this.closeSearchModal());
            backdrop?.addEventListener('click', () => this.closeSearchModal());
            
            // Close with Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.searchModal.classList.contains('active')) {
                    this.closeSearchModal();
                }
            });

            // Search input events
            searchInput?.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });

            // Handle search suggestions
            const searchTags = this.searchModal.querySelectorAll('.search-tag');
            searchTags.forEach(tag => {
                tag.addEventListener('click', () => {
                    searchInput.value = tag.textContent;
                    this.handleSearch(tag.textContent);
                });
            });
        }
    }

    openSearchModal() {
        if (this.searchModal) {
            this.searchModal.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Focus search input
            setTimeout(() => {
                const searchInput = this.searchModal.querySelector('#search-input');
                searchInput?.focus();
            }, 100);
        }
    }

    closeSearchModal() {
        if (this.searchModal) {
            this.searchModal.classList.remove('active');
            document.body.style.overflow = '';
            
            // Clear search results
            const searchInput = this.searchModal.querySelector('#search-input');
            const searchResults = this.searchModal.querySelector('#search-results');
            if (searchInput) searchInput.value = '';
            if (searchResults) {
                searchResults.innerHTML = `
                    <div class="search-suggestions">
                        <h4>人気の検索キーワード</h4>
                        <div class="search-tags">
                            <span class="search-tag">Claude Code インストール</span>
                            <span class="search-tag">AI 開発</span>
                            <span class="search-tag">プロンプト 書き方</span>
                            <span class="search-tag">Git 連携</span>
                            <span class="search-tag">チーム開発</span>
                        </div>
                    </div>
                `;
            }
        }
    }

    handleSearch(query) {
        const searchResults = document.getElementById('search-results');
        if (!searchResults || query.length < 2) {
            return;
        }

        // Simulate search results (in a real app, this would be an API call)
        const mockResults = [
            {
                title: "【2025年最新】Claude Codeとは？AI時代の新しい開発体験",
                excerpt: "Claude Codeは、Anthropic社が提供する革新的なAI開発支援ツールです。",
                url: "articles/what-is-claude-code.html",
                category: "入門編"
            },
            {
                title: "【完全ガイド】Claude Codeのインストールから初期設定まで",
                excerpt: "Windows、Mac、Linuxそれぞれの環境でClaude Codeをセットアップする方法を解説。",
                url: "articles/installation-guide.html",
                category: "セットアップ"
            }
        ];

        const filteredResults = mockResults.filter(result => 
            result.title.toLowerCase().includes(query.toLowerCase()) ||
            result.excerpt.toLowerCase().includes(query.toLowerCase())
        );

        this.displaySearchResults(filteredResults, query);
    }

    displaySearchResults(results, query) {
        const searchResults = document.getElementById('search-results');
        if (!searchResults) return;

        if (results.length === 0) {
            searchResults.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h4>「${query}」の検索結果が見つかりませんでした</h4>
                    <p>別のキーワードで検索してみてください。</p>
                </div>
            `;
            return;
        }

        const resultsHTML = results.map(result => `
            <div class="search-result-item">
                <div class="search-result-category">${result.category}</div>
                <h4 class="search-result-title">
                    <a href="${result.url}">${result.title}</a>
                </h4>
                <p class="search-result-excerpt">${result.excerpt}</p>
            </div>
        `).join('');

        searchResults.innerHTML = `
            <div class="search-results-header">
                <h4>「${query}」の検索結果 (${results.length}件)</h4>
            </div>
            ${resultsHTML}
        `;
    }
}

// Smooth Scrolling for anchor links
class SmoothScrollManager {
    constructor() {
        this.init();
    }

    init() {
        // Handle TOC links and other anchor links
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (link) {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    }
}

// Reading Progress Indicator
class ReadingProgressManager {
    constructor() {
        this.progressBar = null;
        this.init();
    }

    init() {
        this.createProgressBar();
        this.bindScrollEvent();
    }

    createProgressBar() {
        if (document.querySelector('.article-main')) {
            const progressHTML = '<div class="reading-progress"><div class="reading-progress-bar"></div></div>';
            document.body.insertAdjacentHTML('afterbegin', progressHTML);
            this.progressBar = document.querySelector('.reading-progress-bar');
        }
    }

    bindScrollEvent() {
        if (!this.progressBar) return;

        window.addEventListener('scroll', () => {
            const article = document.querySelector('.article-body');
            if (!article) return;

            const articleTop = article.offsetTop;
            const articleHeight = article.offsetHeight;
            const scrollTop = window.pageYOffset;
            const windowHeight = window.innerHeight;
            
            const progress = Math.max(0, Math.min(100, 
                (scrollTop - articleTop + windowHeight) / articleHeight * 100
            ));

            this.progressBar.style.width = `${progress}%`;
        });
    }
}

// Initialize all managers when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    new SearchManager();
    new SmoothScrollManager();
    new ReadingProgressManager();
    
    // Add fade-in animation to article cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe article cards
    document.querySelectorAll('.article-card, .category-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Add CSS for search modal and reading progress
const additionalStyles = `
/* Search Modal */
.search-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 2000;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
}

.search-modal.active {
    opacity: 1;
    visibility: visible;
}

.search-modal-backdrop {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    backdrop-filter: blur(5px);
}

.search-modal-content {
    position: absolute;
    top: 80px;
    left: 50%;
    transform: translateX(-50%);
    width: 90%;
    max-width: 600px;
    background-color: var(--bg-color);
    border-radius: 12px;
    box-shadow: var(--shadow-lg);
    overflow: hidden;
}

.search-header {
    display: flex;
    align-items: center;
    padding: 0;
    border-bottom: 1px solid var(--border-color);
}

.search-input {
    flex: 1;
    padding: 20px 24px;
    border: none;
    background: transparent;
    font-size: 18px;
    color: var(--text-color);
    outline: none;
}

.search-close {
    padding: 20px 24px;
    border: none;
    background: transparent;
    color: var(--secondary-color);
    cursor: pointer;
    font-size: 18px;
}

.search-close:hover {
    color: var(--text-color);
}

.search-results {
    max-height: 400px;
    overflow-y: auto;
    padding: 24px;
}

.search-suggestions h4 {
    margin-bottom: 16px;
    color: var(--text-color);
}

.search-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.search-tag {
    background-color: var(--bg-secondary);
    color: var(--secondary-color);
    padding: 6px 12px;
    border-radius: 16px;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s ease;
}

.search-tag:hover {
    background-color: var(--primary-color);
    color: white;
}

.search-result-item {
    padding: 16px 0;
    border-bottom: 1px solid var(--border-color);
}

.search-result-item:last-child {
    border-bottom: none;
}

.search-result-category {
    font-size: 12px;
    color: var(--primary-color);
    font-weight: 600;
    margin-bottom: 4px;
}

.search-result-title {
    margin-bottom: 8px;
}

.search-result-title a {
    color: var(--text-color);
    text-decoration: none;
}

.search-result-title a:hover {
    color: var(--primary-color);
}

.search-result-excerpt {
    color: var(--secondary-color);
    font-size: 14px;
    margin: 0;
}

.no-results {
    text-align: center;
    padding: 48px 24px;
    color: var(--secondary-color);
}

.no-results i {
    font-size: 48px;
    margin-bottom: 16px;
    opacity: 0.3;
}

/* Reading Progress */
.reading-progress {
    position: fixed;
    top: var(--header-height);
    left: 0;
    width: 100%;
    height: 3px;
    background-color: var(--border-color);
    z-index: 1000;
}

.reading-progress-bar {
    height: 100%;
    background: linear-gradient(90deg, var(--primary-color), #7928ca);
    width: 0%;
    transition: width 0.1s ease;
}

@media (max-width: 768px) {
    .search-modal-content {
        top: 20px;
        width: 95%;
    }
    
    .search-input {
        font-size: 16px;
    }
}
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);