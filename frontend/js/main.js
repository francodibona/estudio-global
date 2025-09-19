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

// Función de registro
function initRegister() {
    const registerForm = document.getElementById('registerForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const terms = document.getElementById('terms').checked;
            
            // Validaciones
            if (!username || !email || !password || !confirmPassword) {
                alert('Por favor completa todos los campos');
                return;
            }
            
            if (password !== confirmPassword) {
                alert('Las contraseñas no coinciden');
                return;
            }
            
            if (password.length < 8) {
                alert('La contraseña debe tener al menos 8 caracteres');
                return;
            }
            
            if (!terms) {
                alert('Debes aceptar los términos y condiciones');
                return;
            }
            
            // Simular registro exitoso
            localStorage.setItem('user', JSON.stringify({
                username: username,
                email: email,
                isLoggedIn: true
            }));
            
            alert('¡Registro exitoso! Bienvenido a Estudio Global');
            window.location.href = 'dashboard.html';
        });
    }
}

// Inicializar funciones según la página
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'register.html') {
        initRegister();
    } else if (currentPage === 'index.html' || currentPage === '') {
        // Funciones de login (ya existentes)
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const username = document.getElementById('username').value;
                const password = document.getElementById('password').value;
                
                if (username && password) {
                    localStorage.setItem('user', JSON.stringify({
                        username: username,
                        isLoggedIn: true
                    }));
                    window.location.href = 'dashboard.html';
                } else {
                    alert('Por favor completa todos los campos');
                }
            });
        }
    }
    
    // Logout
    const logoutBtn = document.getElementById('logoutBtn');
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
    
    const protectedPages = ['dashboard.html'];
    if (protectedPages.includes(currentPage) && !user) {
        window.location.href = 'index.html';
    }
}
