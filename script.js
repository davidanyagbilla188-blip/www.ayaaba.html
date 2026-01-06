const profilePic = document.getElementById('profilePic');
const learnBtn = document.getElementById('learnBtn');

profilePic.addEventListener('click', () => {
    profilePic.style.transform = 'scale(1.1)';
    setTimeout(() => {
        profilePic.style.transform = 'scale(1.0)';
    }, 300);
});

learnBtn.addEventListener('click', (event) => {
    const confirmLeave = confirm("You are now leaving this page to visit Programming Hub. Continue?");
    if (!confirmLeave) {
        event.preventDefault();
    }
});

console.log("Profile page for Anyagbilla David Ayaaba loaded successfully.");