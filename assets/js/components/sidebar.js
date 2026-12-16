function initializeSidebar() {
    const sidebar = document.querySelector('.sidebar-wrapper');
    const toggleBtn = document.querySelector('.sidebar-toggle-btn');
    
    if (!sidebar) return;

    // Create and append backdrop overlay for mobile sidebar
    let overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);
    const closeSidebar = () => {
        sidebar.classList.remove('show');
        overlay.classList.remove('show');
        document.body.classList.remove('mobile-nav-open');
        toggleBtn?.setAttribute('aria-expanded', 'false');
    };
    toggleBtn?.setAttribute('aria-expanded', 'false');
    if (sidebar.id) toggleBtn?.setAttribute('aria-controls', sidebar.id);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') { closeSidebar(); toggleBtn?.focus(); }
    });
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1200) closeSidebar();
    });

    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            sidebar.classList.toggle('show');
            overlay.classList.toggle('show', sidebar.classList.contains('show'));
            document.body.classList.toggle('mobile-nav-open', sidebar.classList.contains('show'));
            toggleBtn.setAttribute('aria-expanded', String(sidebar.classList.contains('show')));
        });

        // Close sidebar when clicking on backdrop overlay
        overlay.addEventListener('click', function () {
            closeSidebar();
        });
    }

    const desktopToggleBtn = document.querySelector('#desktop-sidebar-toggle');
    if (desktopToggleBtn) {
        desktopToggleBtn.addEventListener('click', function () {
            document.body.classList.toggle('sidebar-minimized');
            
            // Toggle icon direction
            const icon = desktopToggleBtn.querySelector('i');
            if (icon) {
                if (document.body.classList.contains('sidebar-minimized')) {
                    icon.className = 'bi bi-chevron-bar-right';
                } else {
                    icon.className = 'bi bi-chevron-bar-left';
                }
            }
            
            // Trigger a window resize event so that charts (ApexCharts) redraw correctly
            setTimeout(() => {
                window.dispatchEvent(new Event('resize'));
            }, 300);
        });
    }
}
