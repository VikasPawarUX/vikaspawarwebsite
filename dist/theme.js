document.documentElement.dataset.theme = 'dark';
try { const savedTheme = localStorage.getItem('vp-theme'); if (savedTheme === 'light' || savedTheme === 'dark') document.documentElement.dataset.theme = savedTheme; } catch {}
