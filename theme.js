function setTheme(theme) {
    if (theme === 'light') {
        document.body.style.setProperty('--bg-color', '#f4f4f4');
        document.body.style.background = '#f4f4f4';
    } else if (theme === 'dark') {
        document.body.style.setProperty('--bg-color', '#181818');
        document.body.style.background = '#181818';
    } else if (theme === 'blue') {
        document.body.style.setProperty('--bg-color', '#e6f0fa');
        document.body.style.background = '#e6f0fa';
    }
}
