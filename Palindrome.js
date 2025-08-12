// Oluwatobiloba Kazeem, 7/20/2025
// Get the form and output elements
// Palindrome.js
let memeInterval; // for controlling the meme animation
// Function to check if a string is a palindrome
function isPalindrome(str) {
    // String Manipulation & Validation
    let cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, ''); // Remove non-alphanumerics
    let reversed = cleaned.split('').reverse().join('');
    // Decision logic
    if (cleaned === reversed) {
        alert(`"${str}" is a palindrome!`);
    } else {
        alert(`"${str}" is NOT a palindrome.`);
    }
}
// Class and Object Example
class UserInput {
    constructor(input) {
        this.original = input;
    }
    validate() {
        return typeof this.original === 'string' && this.original.trim().length > 0;
    }
    checkPalindrome() {
        if (this.validate()) {
            isPalindrome(this.original);
        } else {
            alert("Please enter a valid non-empty string.");
        }
    }
}
// Function to prompt user and check
function promptAndCheck() {
    let input = prompt("Enter a word or phrase:");
    let userInput = new UserInput(input);
    userInput.checkPalindrome();
}
// Looping meme movement
function startMemeMove() {
    let meme = document.getElementById("memeimage");
    let position = 0;
    memeInterval = setInterval(() => {
        if (position >= 300) position = 0; // loop reset
        meme.style.marginLeft = position + "px";
        position += 5;
    }, 100);
}
function stopMemeMove() {
    clearInterval(memeInterval);
}
// Function to change the background color randomly
function changeBackgroundColor() {
    const colors = ["#f0f8ff", "#ffe4e1", "#fafad2", "#e0ffff", "#d8bfd8", "#f5f5dc", "#d3ffd3", "#ffc0cb", "#add8e6"];
    const randomIndex = Math.floor(Math.random() * colors.length);
    document.body.style.backgroundColor = colors[randomIndex];
}

// Call this function when the page loads
window.onload = function () {
    changeBackgroundColor();
}