const shoes = [
    { id: 1, image: "1.png"},
    { id: 2, image: "2.png"},
    { id: 3, image: "3.png"},
    { id: 4, image: "4.png"},
];

const mainImage = document.querySelector(".shoe-image");
const icons = document.querySelectorAll(".icon");

function updateMainImage(shoeId) {
    const selectedShoe = shoes.find(shoe => shoe.id === shoeId);
    mainImage.src = selectedShoe.image;

    // Remove active class from all icons
    icons.forEach(icon => icon.classList.remove("active"));

    // Add active class to current icon
    document.querySelector(`[data-shoe="${shoeId}"]`).classList.add('active');

    // Add 'bigger' class for images 1, 3, 4
    if ([1, 3, 4].includes(shoeId)) {
        mainImage.classList.add('bigger');
    } else {
        mainImage.classList.remove('bigger');
    }
}

icons.forEach(icon => {
    icon.addEventListener("click", () => {
        const shoeId = parseInt(icon.getAttribute('data-shoe'));
        updateMainImage(shoeId);
    });
});

// Initial load
updateMainImage(1);