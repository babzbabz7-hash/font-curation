document.addEventListener('DOMContentLoaded', () => {
    // ンスクロール時のフェードイン演出
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 少し遅延させてリズムを作る
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const items = document.querySelectorAll('.font-item');
    items.forEach(item => {
        observer.observe(item);
    });

    // スムーズスクロール（不親切さを残しつつ、最低限の快適さを提供）
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // タイポグラフィのリズムを強調するための微細な視差効果（オプション）
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            heroTitle.style.transform = `translateY(${scrolled * 0.1}px)`;
            heroTitle.style.opacity = 1 - (scrolled / 700);
        }
    });
});
