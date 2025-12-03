// assets/js/main.js - JavaScript mínimo sin funcionalidad compleja

console.log('Sistema MYD - Abastecedor cargado');

// Funcionalidad básica de tabs
document.addEventListener('DOMContentLoaded', function() {
    // Simulación de cambio de pestañas (solo visual)
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remover clase active de todos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Agregar active al botón clickeado
            this.classList.add('active');
            
            // Mostrar contenido correspondiente
            const tabContent = document.getElementById(tabId);
            if (tabContent) {
                tabContent.classList.add('active');
            }
        });
    });
    
    // Simulación básica de mensajes
    const staticForms = document.querySelectorAll('.static-form');
    staticForms.forEach(form => {
        form.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Acción deshabilitada - Sistema de demostración');
            alert('⚠️ Esta función está deshabilitada en la versión de demostración.\n\nEn el sistema real, esta acción ejecutaría la funcionalidad correspondiente.');
        });
    });
    
    // Simulación de logout
    const logoutButtons = document.querySelectorAll('.btn-logout');
    logoutButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('¿Está seguro que desea cerrar sesión?')) {
                console.log('Usuario cerró sesión');
                window.location.href = 'index.html';
            }
        });
    });
});

// Simulación de carga de datos
function simulateDataLoad() {
    console.log('Cargando datos del sistema...');
    setTimeout(() => {
        console.log('Datos cargados exitosamente');
    }, 1000);
}

// Inicialización
simulateDataLoad();