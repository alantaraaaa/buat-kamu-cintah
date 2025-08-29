document.addEventListener('DOMContentLoaded', () => {
    const handContainer = document.querySelector('.hand-container');
    const heartText = document.querySelector('.heart-text');

    // Menambahkan event listener untuk mengubah warna saat diklik
    handContainer.addEventListener('click', () => {
        const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
        handContainer.style.color = randomColor;
    });

    // Event mouseover untuk mengubah teks
    handContainer.addEventListener('mouseover', () => {
        heartText.textContent = "Aku Sayang Banget!";
    });

    // Event mouseout untuk mengembalikan teks
    handContainer.addEventListener('mouseout', () => {
        heartText.textContent = "Aku Sayang Kamu meme";
    });
});