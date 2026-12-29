
document.addEventListener("DOMContentLoaded", function () {

    const filters = document.querySelectorAll(".galerie-filter");
    const cards = document.querySelectorAll(".galerie-card");

    // FILTRAGE DES IMAGES
    filters.forEach(filter => {

        filter.addEventListener("click", function () {

            filters.forEach(btn => btn.classList.remove("active"));

            this.classList.add("active");

            const category = this.dataset.filter;

            cards.forEach(card => {

                if (
                    category === "all" ||
                    card.dataset.category === category
                ) {
                    card.classList.remove("hide");
                } else {
                    card.classList.add("hide");
                }

            });

        });

    });


    // AGRANDISSEMENT DES IMAGES
    const lightbox = document.getElementById("galerieLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const closeButton = document.getElementById("lightboxClose");

    cards.forEach(card => {

        const image = card.querySelector("img");

        card.querySelector(".galerie-view").addEventListener("click", function (event) {

            event.stopPropagation();

            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            lightbox.classList.add("active");

        });

    });


    // FERMER LA LIGHTBOX
    function closeLightbox() {
        lightbox.classList.remove("active");
        lightboxImage.src = "";
    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    // FERMER AVEC LA TOUCHE ÉCHAP
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeLightbox();
        }

    });

});
