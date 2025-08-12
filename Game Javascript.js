// Oluwatobiloba Kazeem Debugging code // Logic error is total will always equal 0
function playDicegame() {
    const die1 = Math.floor(Math.random() * 6) + 1;
    const die2 = Math.floor(Math.random() * 6) + 1;
    const total = die1 + die2;
    document.getElementById('die1Result').textContent = `Die 1: ${die1}`;
    document.getElementById('die2Result').textContent = `Die 2: ${die2}`;
    document.getElementById('sumResult').textContent = `Total: ${total}`;
    const resultBox = document.getElementById('gameResult');
    const gokuImg = document.getElementById('ultraGoku');
    const yamchaImg = document.getElementById('yamcha');
    if (total >=10 ) {
        resultBox.textContent = `You rolled a ${die1} and a ${die2}. Total ${total}. You Pulled Ultra Instinct!!!`;
        gokuImg.style.display = 'block';
        yamchaImg.style.display = 'none';
    } else {
        resultBox.textContent = `You rolled a ${die1} and a ${die2}. Total ${total}. Damn, You pulled a Yamcha....`;
        gokuImg.style.display = 'none';
        yamchaImg.style.display = 'block';
    }
}