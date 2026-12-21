// Small progressive enhancement: keep external trade links safe and functional.
document.querySelectorAll('a[target="_blank"]').forEach(a => a.rel = 'noopener noreferrer');
