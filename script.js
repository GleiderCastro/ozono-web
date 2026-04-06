// Lógica del Menú Móvil
const btnMenu = document.getElementById('btn-menu');
const menuMovil = document.getElementById('menu-movil');
const enlacesMovil = document.querySelectorAll('.enlace-movil');

btnMenu.addEventListener('click', () => {
    menuMovil.classList.toggle('hidden');
});

enlacesMovil.forEach(enlace => {
    enlace.addEventListener('click', () => {
        menuMovil.classList.add('hidden');
    });
});

// Lógica del Flip Card (Nosotros)
const btnInfo = document.getElementById('btn-info');
const btnCerrar = document.getElementById('btn-cerrar');
const flipper = document.getElementById('flipper');

if(btnInfo && btnCerrar && flipper) {
    btnInfo.addEventListener('click', () => {
        flipper.classList.add('[transform:rotateY(180deg)]');
    });

    btnCerrar.addEventListener('click', () => {
        flipper.classList.remove('[transform:rotateY(180deg)]');
    });
}