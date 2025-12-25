// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simple redirect to dashboard - no validation required
    window.location.href = '/dashboard';
});
