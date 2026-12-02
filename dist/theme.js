try { const savedTheme = localStorage.getItem('vp-theme'); if (savedTheme === 'dark') document.documentElement.dataset.theme = 'dark'; } catch {}
