document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.querySelector('.cta-button');

    ctaButton.addEventListener('click', () => {
        alert('This is just a demo! The button doesn\'t do anything yet.');
    });

    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        card.addEventListener('click', () => {
            alert('You clicked a game! This would normally take you to a game page.');
        });
    });
});