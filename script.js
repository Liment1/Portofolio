/* HOW TO ADD A PROJECT:
   Copy one of the objects inside the 'projects' array (between { and }),
   paste it, and change the details. 
*/

const projects = [

    {
        title: "BalTara (Bali Nusantara)",
        description: "An immersive digital guide to Balinese culinary heritage. Integrates Google Maps API for location context and YouTube Data API for dynamic video content delivery.",
        technologies: "React.js, Google Maps API, YouTube API, Bootstrap",
        githubLink: "https://github.com/Liment1/BalTara",
        liveLink: "http://baltara.me",
        previewType: "image",
        previewSource: "https://github.com/Liment1/BalTara/raw/main/assets/home.png"
    },
    {
        title: "Seadex Corporate Platform",
        description: "A robust corporate profile and inventory management system. Implements Role-Based Access Control (RBAC) for admins and users, facilitating secure e-commerce workflows and dynamic product catalogs.",
        technologies: "Laravel 11, MySQL, Livewire, Bootstrap",
        githubLink: "https://github.com/hhoow0093/UAS-WEBPRO-IF330",
        previewType: "image",
        previewSource: "https://github.com/hhoow0093/UAS-WEBPRO-IF330/raw/main/images/seadex.gif"
    },
    {
        title: "Koperasi Simpan Pinjam (Mobile Banking)",
        description: "A native Android application digitizing savings and loan operations. Features real-time financial tracking, AI-powered credit scoring, and secure transaction proofs. Built with MVVM architecture and Firebase.",
        technologies: "Kotlin, Firebase, MVVM, ML Integration",
        githubLink: "https://github.com/Liment1/Kopearsi_Simpan_Pinjam",
        previewType: "image", 
        previewSource: "https://github.com/Liment1/Kopearsi_Simpan_Pinjam/raw/master/assets/KSP.gif"
    }
];


// This function loads the projects into the HTML
const projectContainer = document.getElementById('project-container');

projects.forEach(project => {
    const card = document.createElement('div');
    card.classList.add('project-card');

    let previewHTML = '';

    // LOGIC: Choose how to display the preview
    if (project.previewType === 'appetize') {
        previewHTML = `
            <div class="app-preview-container">
                <iframe src="${project.previewSource}" width="100%" height="400px" frameborder="0" scrolling="no"></iframe>
            </div>`;
    } else if (project.previewType === 'video') {
        previewHTML = `
            <div class="video-preview-container">
                <video width="100%" autoplay loop muted playsinline>
                    <source src="${project.previewSource}" type="video/mp4">
                </video>
            </div>`;
    } else if (project.previewType === 'image') {
        // New handler for GIFs/Images
        previewHTML = `
            <div class="video-preview-container">
                <img src="${project.previewSource}" alt="${project.title} Preview" style="width: 100%; height: auto; display: block;">
            </div>`;
    }

    card.innerHTML = `
        <h3>${project.title}</h3>
        <p class="project-tech">${project.technologies}</p>
        ${previewHTML}
        <p class="mt-2">${project.description}</p>
        <br>
        <div class="project-links">
            <a href="${project.githubLink}" target="_blank"><i class="fab fa-github"></i> Code</a>
            ${project.liveLink ? `<a href="${project.liveLink}" target="_blank"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ''}
        </div>
    `;

    projectContainer.appendChild(card);
});