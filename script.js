// Attend que le DOM soit chargé
document.addEventListener("DOMContentLoaded", function() {
    // Récupère les éléments
    const modal = document.getElementById("legal-modal");
    const openLegal = document.getElementById("open-legal");
    const closeBtn = document.querySelector(".close");

    // Ouvre le popup des mentions légales
    if (openLegal) {
        openLegal.addEventListener("click", function(e) {
            e.preventDefault();
            modal.style.display = "block";
            document.body.style.overflow = "hidden"; // Empêche le scroll en arrière-plan
        });
    }

    // Ferme le popup
    if (closeBtn) {
        closeBtn.addEventListener("click", function() {
            modal.style.display = "none";
            document.body.style.overflow = "auto"; // Réactive le scroll
        });
    }

    // Ferme si on clique en dehors du popup
    window.addEventListener("click", function(e) {
        if (e.target === modal) {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });

    // Gestion des liens de navigation (smooth scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            if (targetId !== "#") {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });
});

// Gestion du popup CV
const cvModal = document.getElementById("cv-modal");
const openCvButton = document.getElementById("open-cv");
const closeCvButton = document.querySelector("#cv-modal .close");

if (openCvButton) {
    openCvButton.addEventListener("click", function() {
        cvModal.style.display = "block";
        document.body.style.overflow = "hidden";
    });
}

if (closeCvButton) {
    closeCvButton.addEventListener("click", function() {
        cvModal.style.display = "none";
        document.body.style.overflow = "auto";
    });
}

// Bouton "Retour en haut"
const backToTopButton = document.getElementById("back-to-top");

// Affiche le bouton quand on descend dans la page
window.addEventListener("scroll", function() {
    if (window.pageYOffset > 300) { // Affiche après 300px de défilement
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
});

// Retour en haut de la page
backToTopButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Gestion des popups de projets
const projectModal = document.getElementById("project-modal");
const projectButtons = document.querySelectorAll(".project-button");
const closeProjectModal = document.querySelector("#project-modal .close");
const projectModalTitle = document.getElementById("project-modal-title");
const projectModalDescription = document.getElementById("project-modal-description");
const projectPdf = document.getElementById("project-pdf");
const projectDownloadLink = document.getElementById("project-download-link");

// Données des projets (à adapter avec tes projets réels)
const projectsData = [
    {
        title: "Nom du Projet 1",
        description: "Description détaillée du projet 1...",
        pdfUrl: "chemin/vers/projet1.pdf",
        downloadUrl: "chemin/vers/projet1.pdf"
    },
    {
        title: "Nom du Projet 2",
        description: "Description détaillée du projet 2...",
        pdfUrl: "chemin/vers/projet2.pdf",
        downloadUrl: "chemin/vers/projet2.pdf"
    }
    // Ajoute d'autres projets ici
];

// Ouvre le popup du projet
projectButtons.forEach(button => {
    button.addEventListener("click", function() {
        const projectId = this.getAttribute("data-project");
        const project = projectsData[projectId - 1];

        projectModalTitle.textContent = project.title;
        projectModalDescription.textContent = project.description;
        projectPdf.src = project.pdfUrl;
        projectDownloadLink.href = project.downloadUrl;

        projectModal.style.display = "block";
        document.body.style.overflow = "hidden";
    });
});

// Ferme le popup
closeProjectModal.addEventListener("click", function() {
    projectModal.style.display = "none";
    document.body.style.overflow = "auto";
});

// Ferme si on clique en dehors
window.addEventListener("click", function(e) {
    if (e.target === projectModal) {
        projectModal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});