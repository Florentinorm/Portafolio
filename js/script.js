// Initialize AOS Animation Library
AOS.init({
    duration: 1000,
    once: true
});

// Dark Mode Toggle
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('#theme-icon');
const body = document.body;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
}

themeToggle.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    }
});

// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Certificates Data
const certificates = [
{
        id: 1,
        title: "Microsoft Word 2019 Academic",
        platform: "TestingProgram",
        image: "assets/images/cursos/01-word-Tes-Oct19.jpg",
        date: "2019-10-01",
        relevance: 1,
        link: "assets/images/cursos/01-word-Tes-Oct19.jpg"
},
{
        id: 2,
        title: "IT Essentials",
        platform: "Cisco",
        image: "assets/images/cursos/02-essentials-Cis-Dic19.jpg",
        date: "2019-12-11",
        relevance: 1,
        link: "assets/images/cursos/02-essentials-Cis-Dic19.jpg"
},
{
        id: 3,
        title: "Microsoft Excel 2019 Academic",
        platform: "TestingProgram",
        image: "assets/images/cursos/03-excel-Tes-Dic19.jpg",
        date: "2019-12-01",
        relevance: 1,
        link: "assets/images/cursos/03-excel-Tes-Dic19.jpg"
},
{
        id: 4,
        title: "Microsoft PowerPoint 2019 Academic",
        platform: "TestingProgram",
        image: "assets/images/cursos/04-powerpoin-Tes-Dic19.jpg",
        date: "2019-12-01",
        relevance: 1,
        link: "assets/images/cursos/04-powerpoin-Tes-Dic19.jpg"
},
{
        id: 5,
        title: "CCNA Routing and Switching: Introducción a redes",
        platform: "Cisco",
        image: "assets/images/cursos/05-switching-Cis-Ene20.jpg",
        date: "2020-01-08",
        relevance: 1,
        link: "assets/images/cursos/05-switching-Cis-Ene20.jpg"
},
{
        id: 6,
        title: "Fundamentos de electrónica digital",
        platform: "CapEmpleo",
        image: "assets/images/cursos/06-electronica-Cap-Sep20.jpg",
        date: "2020-09-29",
        relevance: 1,
        link: "assets/images/cursos/06-electronica-Cap-Sep20.jpg"
},
{
        id: 7,
        title: "Técnico en electrónica",
        platform: "CapEmpleo",
        image: "assets/images/cursos/07-electrónica-Cap-Sep20.jpg",
        date: "2020-09-26",
        relevance: 1,
        link: "assets/images/cursos/07-electrónica-Cap-Sep20.jpg"
},
{
        id: 8,
        title: "Técnico en redes de datos",
        platform: "CapEmpleo",
        image: "assets/images/cursos/08-redes-Cap-Sep20.jpg",
        date: "2020-09-28",
        relevance: 1,
        link: "assets/images/cursos/08-redes-Cap-Sep20.jpg"
},
{
        id: 9,
        title: "Lógica de programación",
        platform: "CapEmpleo",
        image: "assets/images/cursos/09-programacion-Cap-Oct20.jpg",
        date: "2020-10-19",
        relevance: 1,
        link: "assets/images/cursos/09-programacion-Cap-Oct20.jpg"
},
{
        id: 10,
        title: "Programador de microcontroladores",
        platform: "CapEmpleo",
        image: "assets/images/cursos/10-microcontroladores-Cap-Oct20.jpg",
        date: "2020-10-22",
        relevance: 1,
        link: "assets/images/cursos/10-microcontroladores-Cap-Oct20.jpg"
},
{
        id: 11,
        title: "Desarrollador de interfaces gráficas",
        platform: "CapEmpleo",
        image: "assets/images/cursos/11-interfaces-Cap-Nov20.jpg",
        date: "2020-11-27",
        relevance: 1,
        link: "assets/images/cursos/11-interfaces-Cap-Nov20.jpg"
},
{
        id: 12,
        title: "Diseñador de circuitos impresos (PCB)",
        platform: "CapEmpleo",
        image: "assets/images/cursos/12-circuitos-Cap-Nov20.jpg",
        date: "2020-11-27",
        relevance: 1,
        link: "assets/images/cursos/12-circuitos-Cap-Nov20.jpg"
},
{
        id: 13,
        title: "Programador de microordenadores",
        platform: "CapEmpleo",
        image: "assets/images/cursos/13-microordenadores-Cap-Nov20.jpg",
        date: "2020-11-23",
        relevance: 1,
        link: "assets/images/cursos/13-microordenadores-Cap-Nov20.jpg"
},
{
        id: 14,
        title: "Técnico en comunicaciones inalámbricas",
        platform: "CapEmpleo",
        image: "assets/images/cursos/14-comunicaciones-Cap-Nov20.jpg",
        date: "2020-11-21",
        relevance: 1,
        link: "assets/images/cursos/14-comunicaciones-Cap-Nov20.jpg"
},
{
        id: 15,
        title: "Técnico en internet de las cosas",
        platform: "CapEmpleo",
        image: "assets/images/cursos/15-internet-Cap-Nov20.jpg",
        date: "2020-11-27",
        relevance: 5,
        link: "assets/images/cursos/15-internet-Cap-Nov20.jpg"
},
{
        id: 16,
        title: "Desarrollo de Apps Móviles",
        platform: "Google",
        image: "assets/images/cursos/16-apps-Goo-Nov20.jpg",
        date: "2020-11-10",
        relevance: 6,
        link: "assets/images/cursos/16-apps-Goo-Nov20.jpg"
},
{
        id: 17,
        title: "Introducción a IoT",
        platform: "Cisco",
        image: "assets/images/cursos/17-iot-Cis-Ene21.jpg",
        date: "2021-01-31",
        relevance: 1,
        link: "assets/images/cursos/17-iot-Cis-Ene21.jpg"
},
{
        id: 18,
        title: "AWS Mentefactura GTO - 5to Webinar",
        platform: "aws Mentefactura",
        image: "assets/images/cursos/18-aws-aws-Feb21.jpg",
        date: "2021-02-10",
        relevance: 4,
        link: "assets/images/cursos/18-aws-aws-Feb21.jpg"
},
{
        id: 19,
        title: "Scrum Fundamentals Certified.",
        platform: "Scrum Study",
        image: "assets/images/cursos/19-scrum-Scr-Sep22.jpg",
        date: "2022-09-12",
        relevance: 7,
        link: "assets/images/cursos/19-scrum-Scr-Sep22.jpg"
},
{
        id: 20,
        title: "Taller en Habilidades Digitales En Robótica y Automatización",
        platform: "Universal Robots",
        image: "assets/images/cursos/20-robotica-Uni-Oct22.jpg",
        date: "2022-10-7",
        relevance: 3,
        link: "assets/images/cursos/20-robotica-Uni-Oct22.jpg"
},
{
        id: 21,
        title: "Academia GA JAVA",
        platform: "open university",
        image: "assets/images/cursos/21-java-ope-May23.jpg",
        date: "2023-10-24",
        relevance: 1,
        link: "assets/images/cursos/21-java-ope-May23.jpg"
},
{
        id: 22,
        title: "Conoce Indra México",
        platform: "open university",
        image: "assets/images/cursos/22-indra-ope-May23.jpg",
        date: "2023-05-15",
        relevance: 1,
        link: "assets/images/cursos/22-indra-ope-May23.jpg"
},
{
        id: 23,
        title: "ONBOARDING - GLOBAL - MINSAIT 2023",
        platform: "open university",
        image: "assets/images/cursos/23-onboardiding-ope-May23.jpg",
        date: "2023-05-24",
        relevance: 1,
        link: "assets/images/cursos/23-onboardiding-ope-May23.jpg"
},
{
        id: 24,
        title: "Scrum",
        platform: "open university",
        image: "assets/images/cursos/24-scrum-ope-May23.jpg",
        date: "2023-05-24",
        relevance: 1,
        link: "assets/images/cursos/24-scrum-ope-May23.jpg"
},
{
        id: 25,
        title: "Curso completo de Linux Manejo de comandos y Shell Script.",
        platform: "Udemy",
        image: "assets/images/cursos/25-linux-Ude-Jun23.jpg",
        date: "2023-06-15",
        relevance: 1,
        link: "assets/images/cursos/25-linux-Ude-Jun23.jpg"
},
{
        id: 26,
        title: "Guía completa Junit Mockito y Spring Boot Test 2023.",
        platform: "Udemy",
        image: "assets/images/cursos/26-spring-Ude-Jun23.jpg",
        date: "2023-06-28",
        relevance: 1,
        link: "assets/images/cursos/26-spring-Ude-Jun23.jpg"
},
// {
//         id: 27,
//         title: "Máster Completo en Java de Cero a Experto.",
//         platform: "Udemy",
//         image: "assets/images/cursos/27-java-Ude-Jun23.jpg",
//         date: "2023-06-01",
//         relevance: 1,
//         link: "assets/images/cursos/27-java-Ude-Jun23.jpg"
// },
{
        id: 28,
        title: "Microservicios con Spring Boot y Spring Cloud Netflix Eureka.",
        platform: "Udemy",
        image: "assets/images/cursos/28-spring-Ude-Jun23.jpg",
        date: "2023-06-20",
        relevance: 1,
        link: "assets/images/cursos/28-spring-Ude-Jun23.jpg"
},
{
        id: 29,
        title: "Git+GitHub: Todo un sistema de control de versiones desde cero",
        platform: "Udemy",
        image: "assets/images/cursos/29-git-Ude-Jun23.jpg",
        date: "2023-06-06",
        relevance: 1,
        link: "assets/images/cursos/29-git-Ude-Jun23.jpg"
},
{
        id: 30,
        title: "[2023] Scrum Master Certificación.",
        platform: "Udemy",
        image: "assets/images/cursos/30-scrum-Ude-Jul23.jpg",
        date: "2023-10-24",
        relevance: 1,
        link: "assets/images/cursos/30-scrum-Ude-Jul23.jpg"
},
{
        id: 31,
        title: "Docker de principiante a experto",
        platform: "Udemy",
        image: "assets/images/cursos/31-docker-Ude-Jul23.jpg",
        date: "2023-07-03",
        relevance: 1,
        link: "assets/images/cursos/31-docker-Ude-Jul23.jpg"
},
{
        id: 32,
        title: "Seguridad de la Información: la aventura continúa",
        platform: "open university",
        image: "assets/images/cursos/32-seguridad-ope-Sep23.jpg",
        date: "2023-09-29",
        relevance: 1,
        link: "assets/images/cursos/32-seguridad-ope-Sep23.jpg"
},
{
        id: 33,
        title: "Scrum & Agile | Aprende y Profundiza las Metodologias Agiles",
        platform: "Udemy",
        image: "assets/images/cursos/33-scrum-Ude-Sep23.jpg",
        date: "2023-09-04",
        relevance: 1,
        link: "assets/images/cursos/33-scrum-Ude-Sep23.jpg"
},
{
        id: 34,
        title: "[2024] Scrum Master Certification - Español.",
        platform: "Udemy",
        image: "assets/images/cursos/34-scrum-Ude-Oct23.jpg",
        date: "2023-10-24",
        relevance: 1,
        link: "assets/images/cursos/34-scrum-Ude-Oct23.jpg"
},
{
        id: 35,
        title: "Complete Agile Scrum Master Certification Training.",
        platform: "Udemy",
        image: "assets/images/cursos/35-scrum-Ude-Oct23.jpg",
        date: "2023-10-03",
        relevance: 1,
        link: "assets/images/cursos/35-scrum-Ude-Oct23.jpg"
},
{
        id: 36,
        title: "Ética y Competencia 2023",
        platform: "open university",
        image: "assets/images/cursos/36-etica-ope-Oct23.jpg",
        date: "2023-10-17",
        relevance: 1,
        link: "assets/images/cursos/36-etica-ope-Oct23.jpg"
},
{
        id: 37,
        title: "SCRUM MASTER PROFESSIONAL CERTIFICATE SMPC",
        platform: "CertiProf",
        image: "assets/images/cursos/37-scrum-Cer-Nov23.jpg",
        date: "2023-11-14",
        relevance: 9,
        link: "assets/images/cursos/37-scrum-Cer-Nov23.jpg"
},
{
        id: 38,
        title: "Software Testing desde cero MasterClass todo en 1 (2024)",
        platform: "Udemy",
        image: "assets/images/cursos/38-testing-Ude-Dic23.jpg",
        date: "2023-12-11",
        relevance: 1,
        link: "assets/images/cursos/38-testing-Ude-Dic23.jpg"
},
{
        id: 39,
        title: "Software Testing desde cero MasterClass todo en 1 - 2023",
        platform: "Udemy",
        image: "assets/images/cursos/39-testing-Ude-Dic23.jpg",
        date: "2023-12-11",
        relevance: 1,
        link: "assets/images/cursos/39-testing-Ude-Dic23.jpg"
},
{
        id: 40,
        title: "COBOL curso completo Empieza a programar Ya.",
        platform: "Udemy",
        image: "assets/images/cursos/40-cobol-Ude-Feb24.jpg",
        date: "2024-02-19",
        relevance: 1,
        link: "assets/images/cursos/40-cobol-Ude-Feb24.jpg"
},
{
        id: 41,
        title: "Curso de Mainframe completo zOS desde 0.",
        platform: "Udemy",
        image: "assets/images/cursos/41-mainframe-Ude-Feb24.jpg",
        date: "2024-02-22",
        relevance: 1,
        link: "assets/images/cursos/41-mainframe-Ude-Feb24.jpg"
},
{
        id: 42,
        title: "Mainframe IBM en tu PC.",
        platform: "Udemy",
        image: "assets/images/cursos/42-mainframe-Ude-Feb24.jpg",
        date: "2024-02-26",
        relevance: 1,
        link: "assets/images/cursos/42-mainframe-Ude-Feb24.jpg"
},
{
        id: 43,
        title: "Programando en COBOL-CICS.",
        platform: "Udemy",
        image: "assets/images/cursos/43-cobol-Ude-Feb24.jpg",
        date: "2024-0-15",
        relevance: 1,
        link: "assets/images/cursos/43-cobol-Ude-Feb24.jpg"
},
{
        id: 44,
        title: "Curso de REXX completo, desde 0, para Windows y z/OS.",
        platform: "Udemy",
        image: "assets/images/cursos/44-rexx-Ude-Mar24.jpg",
        date: "2024-03-05",
        relevance: 1,
        link: "assets/images/cursos/44-rexx-Ude-Mar24.jpg"
},
{
        id: 45,
        title: "Ética y Competencia 2024",
        platform: "open university",
        image: "assets/images/cursos/45-etica-ope-Dic24.jpg",
        date: "2024-11-06",
        relevance: 1,
        link: "assets/images/cursos/45-etica-ope-Dic24.jpg"
},
{
        id: 46,
        title: "Buenas prácticas en Seguridad de la Información",
        platform: "open university",
        image: "assets/images/cursos/46-seguridad-ope-Dic24.jpg",
        date: "2024-12-10",
        relevance: 1,
        link: "assets/images/cursos/46-seguridad-ope-Dic24.jpg"
},
{
        id: 47,
        title: "AWS Certified Cloud Practitioner (CLF-C02).",
        platform: "Udemy",
        image: "assets/images/cursos/47-aws-Ude-Jun25.jpg",
        date: "2025-06-24",
        relevance: 8,
        link: "assets/images/cursos/47-aws-Ude-Jun25.jpg"
},
{
        id: 48,
        title: "Máster de especialista en Ciencia de Datos con Python",
        platform: "Udemy",
        image: "assets/images/cursos/48-python-Ude-Oct25.jpg",
        date: "2025-10-16",
        relevance: 5,
        link: "assets/images/cursos/48-python-Ude-Oct25.jpg"
},
{
        id: 49,
        title: "Snowflake for Developers",
        platform: "Udemy",
        image: "assets/images/cursos/49-snowflake-Ude-Oct25.jpg",
        date: "2025-10-17",
        relevance: 5,
        link: "assets/images/cursos/49-snowflake-Ude-Oct25.jpg"
},
{
        id: 50,
        title: "Análisis de Datos con Pandas y Python",
        platform: "Udemy",
        image: "assets/images/cursos/50-Python-Ude-Dic25.jpg",
        date: "2025-12-15",
        relevance: 6,
        link: "assets/images/cursos/50-Python-Ude-Dic25.jpg"
},
{
        id: 51,
        title: " Máster en SQL Server: Desde Cero a Profesional [OFICIAL] '25",
        platform: "Udemy",
        image: "assets/images/cursos/51-SQL-Ude-Ene26.jpg",
        date: "2026-01-14",
        relevance: 6,
        link: "assets/images/cursos/51-SQL-Ude-Ene26.jpg"
},
];

// Render Certificates
const certBody = document.getElementById('certificates-body');
const platformSelect = document.getElementById('platform-select');
let currentSort = 'relevant';
let currentPlatform = 'all';

function renderCertificates() {
    certBody.innerHTML = '';

    // Filter by platform
    let filteredCerts = currentPlatform === 'all'
        ? [...certificates]
        : certificates.filter(cert => cert.platform === currentPlatform);

    // Sort
    filteredCerts.sort((a, b) => {
        if (currentSort === 'relevant') {
            return b.relevance - a.relevance;
        } else if (currentSort === 'recent') {
            return new Date(b.date) - new Date(a.date);
        } else if (currentSort === 'oldest') {
            return new Date(a.date) - new Date(b.date);
        }
        return 0;
    });

    filteredCerts.forEach(cert => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="cert-title-cell">
                    <img src="${cert.image}" alt="${cert.title}" class="cert-mini-img">
                    <span>${cert.title}</span>
                </div>
            </td>
            <td><span class="cert-platform-badge">${cert.platform}</span></td>
            <td>${cert.date}</td>
            <td>
                <button class="btn btn-primary btn-sm view-cert-btn" data-id="${cert.id}">
                    <i class="fas fa-eye"></i> Ver
                </button>
            </td>
        `;

        certBody.appendChild(row);
    });

    // Add event listeners to new buttons
    document.querySelectorAll('.view-cert-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const certId = parseInt(btn.getAttribute('data-id'));
            const cert = certificates.find(c => c.id === certId);
            if (cert) openModal(cert);
        });
    });
}

// Initial Render
renderCertificates();

// Filter/Sort Logic
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked
        btn.classList.add('active');

        currentSort = btn.getAttribute('data-sort');
        renderCertificates();
    });
});

platformSelect.addEventListener('change', (e) => {
    currentPlatform = e.target.value;
    renderCertificates();
});

// Modal Logic
const modal = document.getElementById('cert-modal');
const closeModal = document.querySelector('.close-modal');
const modalTitle = document.getElementById('modal-title');
const modalImg = document.getElementById('modal-img');
const modalDownload = document.getElementById('modal-download');

function openModal(cert) {
    modal.style.display = 'flex';
    modalTitle.textContent = cert.title;
    modalImg.src = cert.image;
    modalDownload.href = cert.link; // In a real app this would be a PDF link
}

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});
