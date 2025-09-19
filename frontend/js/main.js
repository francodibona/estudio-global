 // Función de login
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');
    
    // Login
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            if (username && password) {
                // Guardar en localStorage (simulación)
                localStorage.setItem('user', JSON.stringify({
                    username: username,
                    isLoggedIn: true
                }));
                
                // Redirigir al dashboard
                window.location.href = 'dashboard.html';
            } else {
                alert('Por favor completa todos los campos');
            }
        });
    }
    
    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('user');
            window.location.href = 'index.html';
        });
    }
    
    // Verificar autenticación
    checkAuth();
});

function checkAuth() {
    const user = localStorage.getItem('user');
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'dashboard.html' && !user) {
        window.location.href = 'index.html';
    }
}
