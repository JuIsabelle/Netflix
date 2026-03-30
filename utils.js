export function getYouTubeId(url) {
    if (!url) return "7RUA0IOfar8";

    const cleanUrl = url.split('?')[0].split('#')[0];

    if (cleanUrl.includes('v=')) {
        return cleanUrl.split('v=')[1].split('&')[0];
    }

    return cleanUrl.split('/').pop();
}

export function getRandomMatchScore() {
    return Math.floor(Math.random() * 20 + 80);
}

export function getRandomDuration(hasProgress) {
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

export function getRandomAgeBadge() {
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}
