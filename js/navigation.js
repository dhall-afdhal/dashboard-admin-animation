// ============================================
// NAVIGATION HELPER - Set Active Menu
// ============================================
function setActiveMenu(currentPage) {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        const link = item.querySelector('a');
        if (link && link.getAttribute('href') === currentPage) {
            item.classList.add('active');
        }
    });
}

// Auto-detect current page and set active menu
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    setActiveMenu(currentPage);
});

