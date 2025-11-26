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
        title: "Master en JavaScript",
        platform: "udemy",
        image: "assets/images/cert-placeholder.png",
        date: "2023-05-15",
        relevance: 10,
        link: "#"
    },
    {
        id: 2,
        title: "Full Stack Web Development",
        platform: "coursera",
        image: "assets/images/cert-placeholder.png",
        date: "2022-11-20",
        relevance: 9,
        link: "#"
    },
    {
        id: 3,
        title: "Arquitectura de Software",
        platform: "platzi",
        image: "assets/images/cert-placeholder.png",
        date: "2023-08-10",
        relevance: 8,
        link: "#"
    },
    {
        id: 4,
        title: "Python for Data Science",
        platform: "coursera",
        image: "assets/images/cert-placeholder.png",
        date: "2021-03-05",
        relevance: 7,
        link: "#"
    }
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
