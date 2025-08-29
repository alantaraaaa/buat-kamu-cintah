document.addEventListener('DOMContentLoaded', () => {
    const myButton = document.getElementById('myButton');
    const messageDisplay = document.getElementById('message');
    const mainText = document.getElementById('mainText');

    let clickCount = 0;
    const messages = [
        "Aww, makasih sayang! ❤️",
        "Kamu gemes banget sih!",
        "Aku makin sayang kamu deh...",
        "Iya, aku juga sayang kamuuuu!",
        "Terus pencet dong! 😉"
    ];

    myButton.addEventListener('click', () => {
        // Hentikan animasi textPop saat tombol diklik
        mainText.style.animation = 'none';

        // Tampilkan pesan
        const currentMessage = messages[clickCount % messages.length];
        messageDisplay.textContent = currentMessage;
        messageDisplay.classList.remove('hidden');
        
        // Tambahkan animasi "pop" singkat pada tombol setelah diklik
        myButton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            myButton.style.transform = 'scale(1)';
        }, 100);

        // Jika ini bukan klik pertama, ubah warna AIS menjadi acak
        if (clickCount > 0) {
            const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
            mainText.style.color = randomColor;
        }

        clickCount++;
    });
});