document.addEventListener('DOMContentLoaded', () => {
    const characterCards = document.querySelectorAll('.character-card');
    const imageModal = document.getElementById('image-modal');
    const modalImage = document.getElementById('zoomed-image');
    const closeModal = document.querySelector('.close-modal');

    characterCards.forEach(card => {
        const chatButton = card.querySelector('.chat-button');
        const profileImage = card.querySelector('.profile-image');
        const characterId = card.dataset.character;

        chatButton.addEventListener('click', () => {
            window.location.href = `chat.html?character=${characterId}`;
        });

        profileImage.addEventListener('click', () => {
            imageModal.style.display = "block";
            modalImage.src = profileImage.src;
        });
    });

    closeModal.addEventListener('click', () => {
        imageModal.style.display = "none";
    });

    window.addEventListener('click', (event) => {
        if (event.target == imageModal) {
            imageModal.style.display = "none";
        }
    });
});
