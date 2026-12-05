let count = 0; // Initialize count to 0

function increaseCount() {
    count++; // Increment count by 1
    displayCount(); // Update the display
    checkCountValue(); // Check count value and display message   
}

function displayCount() {
    document.getElementById('countDisplay').innerHTML = count; // Display the current count
}

function checkCountValue() {
    if (count === 10) {
        alert("Your Instagram post gained 10 followers! Congratulations!");
    } else if (count === 20) {
        alert("Your Instagram post gained 20 followers! Keep it up!");
    }
}

function resetCount() {
    count = 0; // Reset count to 0
    displayCount(); // Update the display to show 0
    alert("The Follower Count has been reset."); // Display popup box
}