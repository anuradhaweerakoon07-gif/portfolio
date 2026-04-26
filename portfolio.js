// Handle form submission
document.querySelector('form[name="submit-to-google-sheet"]').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent the default form submission

    // Display success message
    document.getElementById('msg').innerHTML = 'Thank you for your message! I will get back to you soon.';

    // Optionally, clear the form
    this.reset();
});