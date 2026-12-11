// Wait until the HTML page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // DARK AND LIGHT MODE
    const themeToggle = document.getElementById("theme-toggle");

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            document.body.classList.toggle("dark");

            const isDark = document.body.classList.contains("dark");

            themeToggle.textContent = isDark ? "☀️" : "🌙";
        });
    }

    // MOBILE NAVIGATION MENU
    const menuToggle = document.getElementById("menu-toggle");
    const navbar = document.getElementById("navbar");

    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", function () {
            navbar.classList.toggle("active");

            const isOpen = navbar.classList.contains("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        // Close menu when a navigation link is clicked
        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // PROJECT DETAILS MODAL
    const projectModal = document.getElementById("project-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalDescription = document.getElementById("modal-description");
    const closeModal = document.getElementById("close-modal");

    const projectButtons = document.querySelectorAll(".project-btn");

    projectButtons.forEach(function (button) {
        button.addEventListener("click", function () {

            const title = button.getAttribute("data-title");
            const description = button.getAttribute("data-description");

            if (projectModal && modalTitle && modalDescription) {
                modalTitle.textContent = title || "Project Details";
                modalDescription.textContent = description || "No details available.";

                projectModal.classList.add("active");
            }
        });
    });

    // CLOSE PROJECT MODAL
    if (closeModal && projectModal) {
        closeModal.addEventListener("click", function () {
            projectModal.classList.remove("active");
        });

        // Close when clicking outside the modal content
        projectModal.addEventListener("click", function (event) {
            if (event.target === projectModal) {
                projectModal.classList.remove("active");
            }
        });
    }

    // CLOSE MODAL USING ESCAPE KEY
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && projectModal) {
            projectModal.classList.remove("active");
        }
    });

});