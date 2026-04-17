// Attend que le DOM soit chargé
document.addEventListener("DOMContentLoaded", function () {
    // Récupère les éléments
    const modal = document.getElementById("legal-modal");
    const openLegal = document.getElementById("open-legal");
    const closeBtn = document.querySelector("#legal-modal .close");

    // Ouvre le popup des mentions légales
    if (openLegal) {
        openLegal.addEventListener("click", function (e) {
            e.preventDefault();
            modal.style.display = "block";
            document.body.style.overflow = "hidden"; // Empêche le scroll en arrière-plan
        });
    }

    // Ferme le popup
    if (closeBtn) {
        closeBtn.addEventListener("click", function () {
            modal.style.display = "none";
            document.body.style.overflow = "auto"; // Réactive le scroll
        });
    }

    // Ferme si on clique en dehors du popup
    window.addEventListener("click", function (e) {
        if (e.target === modal) {
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });

    // Gestion des liens de navigation (smooth scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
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

// Ouvre le popup du CV
openCvButton.addEventListener("click", function () {
    cvModal.style.display = "block";
    document.body.style.overflow = "hidden";
});

// Ferme le popup
closeCvButton.addEventListener("click", function () {
    cvModal.style.display = "none";
    document.body.style.overflow = "auto";
});

// Ferme si on clique en dehors
window.addEventListener("click", function (e) {
    if (e.target === cvModal) {
        cvModal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});

// Gestion du popup form
const formModal = document.getElementById("form-modal");
const openformButton = document.getElementById("open-form");
const closeformButton = document.querySelector("#form-modal .close");

// Ouvre le popup du form
openformButton.addEventListener("click", function () {
    formModal.style.display = "block";
    document.body.style.overflow = "hidden";
});

// Ferme le popup
closeformButton.addEventListener("click", function () {
    formModal.style.display = "none";
    document.body.style.overflow = "auto";
});

// Ferme si on clique en dehors
window.addEventListener("click", function (e) {
    if (e.target === formModal) {
        formModal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});

// Bouton "Retour en haut"
const backToTopButton = document.getElementById("back-to-top");

// Affiche le bouton quand on descend dans la page
window.addEventListener("scroll", function () {
    if (window.pageYOffset > 300) { // Affiche après 300px de défilement
        backToTopButton.classList.add("show");
    } else {
        backToTopButton.classList.remove("show");
    }
});

// Retour en haut de la page
backToTopButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Gestion des popups de projets

// Données des projets (à adapter avec tes projets réels)
const projectsData = [
    {
        title: "Installation Linux Dual Disk",
        description: `
        <h4>Contexte</h4>
        <p>
            Ce projet, réalisé dans le cadre de mon <strong>BTS SIO SLAM</strong> au Lycée Saint-Louis (Châteaulin),
            avait pour objectif d'installer et configurer un système Linux sur une architecture hybride
            <strong>SSD/HDD</strong>, tout en sécurisant l'accès distant via SSH.
        </p>

        <h4>Objectifs principaux</h4>
        <ul>
            <li>Installer un SSD supplémentaire et étendre la RAM (de 8 Go à 16 Go).</li>
            <li>Configurer un partitionnement optimisé :
                <ul>
                    <li><strong>SSD</strong> : Système (/) et partition EFI (/boot/efi).</li>
                    <li><strong>HDD</strong> : Stockage utilisateur (/home).</li>
                </ul>
            </li>
            <li>Configurer le réseau avec une IP statique via Netplan.</li>
            <li>Déployer et sécuriser un serveur SSH pour l'administration à distance.</li>
            <li>Tester les performances (CPU, RAM, disques, réseau) avec des outils dédiés.</li>
        </ul>

        <h4>Étapes clés</h4>
        <ol>
            <li>
                <strong>Préparation matérielle</strong> :
                <ul>
                    <li>Ajout d'un SSD <em>Samsung 870 EVO 250 Go</em> et extension de la RAM.</li>
                    <li>Réinitialisation du mot de passe BIOS via le jumper de la carte mère.</li>
                    <li>Configuration du boot depuis une clé USB Lubuntu.</li>
                </ul>
            </li>
            <li>
                <strong>Installation et partitionnement</strong> :
                <ul>
                    <li>Suppression des partitions existantes et création de nouvelles partitions optimisées.</li>
                    <li>Installation de Lubuntu avec une configuration minimale.</li>
                </ul>
            </li>
            <li>
                <strong>Configuration réseau et SSH</strong> :
                <ul>
                    <li>Attribution d'une IP statique (<code>10.29.199.5</code>) et configuration DNS.</li>
                    <li>Installation et sécurisation du serveur SSH pour un accès distant.</li>
                </ul>
            </li>
            <li>
                <strong>Tests de performance</strong> :
                <ul>
                    <li>Benchmark CPU/RAM avec <code>stress-ng</code> et <code>sysbench</code>.</li>
                    <li>Mesure des performances disque avec <code>fio</code>.</li>
                    <li>Test du débit réseau avec <code>iperf3</code>.</li>
                </ul>
            </li>
        </ol>

        <h4>Compétences acquises</h4>
        <ul>
            <li>Maîtrise du <strong>partitionnement avancé</strong> sous Linux.</li>
            <li>Configuration réseau avec <strong>Netplan</strong> et gestion des IP statiques.</li>
            <li>Déploiement et sécurisation d'un <strong>serveur SSH</strong>.</li>
            <li>Utilisation d'outils de benchmark (<code>sysbench</code>, <code>fio</code>, <code>iperf3</code>).</li>
            <li>Résolution de problèmes matériels (réinitialisation BIOS, gestion des disques).</li>
        </ul>

        <h4>Résultats et conclusions</h4>
        <p>
            Ce projet m'a permis de comprendre l'importance d'une <strong>architecture disque optimisée</strong>
            pour les performances système, ainsi que les bonnes pratiques pour sécuriser un accès distant.
            Les tests de performance ont confirmé l'intérêt d'utiliser un SSD pour le système et un HDD pour le stockage.
        </p>
        <p>
            Une expérience enrichissante, complémentaire aux notions vues en <strong>SISR</strong>,
            notamment pour l'administration système et réseau.
        </p>
    `,
        pdfUrl: "./images/MaëlGARGADENNEC-DocumentationTechnique.pdf",
        downloadUrl: "./images/MaëlGARGADENNEC-DocumentationTechnique.pdf"
    },
    {
        title: "A suivre",
        description: "Description détaillée du projet 2...",
        pdfUrl: "chemin/vers/projet2.pdf",
        downloadUrl: "chemin/vers/projet2.pdf"
    }
    // Ajoute d'autres projets ici
];

const cardData = [
    {
        title: "Installation Linux Dual Disk",
        description: `Ce projet, réalisé dans le cadre de mon <strong>BTS SIO SLAM</strong> au Lycée Saint-Louis (Châteaulin),
        avait pour objectif d'installer et configurer un système Linux sur une architecture hybride
        <strong>SSD/HDD</strong>, tout en sécurisant l'accès distant via SSH.`,
    }, {
        title: "A suivre",
        description: `Description résumé du projet`,
    }
]

const projectContainer = document.getElementById("projects-container");
var projectCard0 = document.getElementById("project-card");
var textCard = `<h3>Nom du Projet 1</h3>
<p class="project-description">
    Brève description du projet (2-3 lignes max).
</p>
<button class="project-button" data-project="1">Voir la documentation</button>
`;
const card = document.createElement("div")
card.innerHTML = textCard
card.className = "project-card"

compteur = 1;
window.addEventListener("load", (event) => {
    projectsData.forEach(element => {
        const card = document.createElement("div");
        card.innerHTML = textCard;
        card.className = "project-card";
        card.id = "project-card" + compteur;
        projectContainer.appendChild(card);
        var projectButton = document.querySelector("#project-card" + compteur + " .project-button");
        projectButton.setAttribute("data-project", (compteur));


        const projectModal = document.getElementById("project-modal");
        const projectModalTitle = document.getElementById("project-modal-title");
        const projectModalDescription = document.getElementById("project-modal-description");
        const projectPdf = document.getElementById("project-pdf");
        const projectDownloadLink = document.getElementById("project-download-link");
        projectButton.addEventListener("click", function () {
            const projectId = this.getAttribute("data-project");
            const project = projectsData[projectId - 1];

            projectModalTitle.textContent = project.title;
            projectModalDescription.innerHTML = project.description;
            projectPdf.src = project.pdfUrl;
            projectDownloadLink.href = project.downloadUrl;

            projectModal.style.display = "block";
            document.body.style.overflow = "hidden";
        });
        var projectTitle = document.querySelector("#project-card" + compteur + " h3");
        projectTitle.innerHTML = cardData[compteur - 1].title;
        var projectText = document.querySelector("#project-card" + compteur + " p");
        projectText.innerHTML = cardData[compteur - 1].description;
        compteur++;
    })
});

// Ouvre le popup du projet

const projectModal = document.getElementById("project-modal");
const projectButtons = document.querySelectorAll(".project-button");
const closeProjectModal = document.querySelector("#project-modal .close");
const projectModalTitle = document.getElementById("project-modal-title");
const projectModalDescription = document.getElementById("project-modal-description");
const projectPdf = document.getElementById("project-pdf");
const projectDownloadLink = document.getElementById("project-download-link");

projectButtons.forEach(button => {
    button.addEventListener("click", function () {
        const projectId = this.getAttribute("data-project");
        const project = projectsData[projectId - 1];

        projectModalTitle.textContent = project.title;
        projectModalDescription.innerHTML = project.description;
        projectPdf.src = project.pdfUrl;
        projectDownloadLink.href = project.downloadUrl;

        projectModal.style.display = "block";
        document.body.style.overflow = "hidden";
    });
});

// Ferme le popup
closeProjectModal.addEventListener("click", function () {
    projectModal.style.display = "none";
    document.body.style.overflow = "auto";
});

// Ferme si on clique en dehors
window.addEventListener("click", function (e) {
    if (e.target === projectModal) {
        projectModal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});

// Gestion du popup de contact
const contactModal = document.getElementById("contact-modal");
const openContactButton = document.getElementById("open-contact");
const closeContactButton = document.querySelector("#contact-modal .close");

// Ouvre le popup de contact
openContactButton.addEventListener("click", function() {
    contactModal.style.display = "block";
    document.body.style.overflow = "hidden";
});

// Ferme le popup
closeContactButton.addEventListener("click", function() {
    contactModal.style.display = "none";
    document.body.style.overflow = "auto";
});

// Ferme si on clique en dehors
window.addEventListener("click", function(e) {
    if (e.target === contactModal) {
        contactModal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});

// Confirmation après envoi du formulaire
document.querySelector('form[name="contact"]').addEventListener('submit', function(e) {
    setTimeout(function() {
        alert("Merci pour votre message ! Je vous répondrai dès que possible.");
        contactModal.style.display = "none";
        document.body.style.overflow = "auto";
    }, 500);
});