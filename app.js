(function () {
    // Botones de navegación
    [...document.querySelectorAll(".control")].forEach(button => {
        button.addEventListener("click", function() {
            document.querySelector(".active-btn").classList.remove("active-btn");
            this.classList.add("active-btn");
            document.querySelector(".active").classList.remove("active");
            document.getElementById(button.dataset.id).classList.add("active");
        });
    });

    // Logo
    document.querySelector(".theme-btn").addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        const logoImg = document.getElementById("logo-img");
        if (document.body.classList.contains("light-mode")) {
            logoImg.src = "img/logos/Logo_black.png"; // Ruta de la imagen para el modo claro
        } else {
            logoImg.src = "img/logos/Logo_light.png"; // Ruta de la imagen para el modo oscuro
        }
    });
})();

// Filtrar cursos
document.addEventListener('DOMContentLoaded', () => {
    const filtroSelect = document.getElementById('filtroPlataforma');
    const tablaBody = document.querySelector('#tablaProyectos tbody');
    const filas = tablaBody.getElementsByTagName('tr');

    function aplicarFiltro() {
        const filtro = filtroSelect.value.toLowerCase();

        for (let i = 0; i < filas.length; i++) {
            const columnaPlataforma = filas[i].getElementsByTagName('td')[1];

            if (columnaPlataforma) {
                const textoCelda = columnaPlataforma.textContent.toLowerCase() || columnaPlataforma.innerText.toLowerCase();
                
                if (filtro === "" || textoCelda.indexOf(filtro) > -1) {
                    filas[i].style.display = ""; 
                } else {
                    filas[i].style.display = "none"; 
                }
            }
        }
    }

    filtroSelect.addEventListener('change', aplicarFiltro);
});


// modal
const modal = document.getElementById('modalImagen');
const modalImg = modal.querySelector('img');
const cerrar = modal.querySelector('.cerrar');

document.querySelectorAll('#tablaProyectos tbody tr').forEach(row => {
    row.addEventListener('click', () => {
        const imgSrc = row.dataset.img;
        modalImg.src = imgSrc;
        modal.style.display = 'flex';
    });
});

cerrar.addEventListener('click', () => modal.style.display = 'none');
modal.addEventListener('click', e => {
    if(e.target === modal) modal.style.display = 'none';
});