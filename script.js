/*viv0*/
document.addEventListener("DOMContentLoaded", () => {
    const ratings = document.querySelectorAll('.rating');

    ratings.forEach(rateBox => {
        const ratingValue = parseFloat(rateBox.dataset.rate);
        const fullStars = Math.floor(ratingValue);
        const halfStar = ratingValue % 1 !== 0;

        for (let i = 0; i < fullStars; i++) {
            rateBox.innerHTML += `<i class="fa-solid fa-star"></i>`;
        }
        if (halfStar) {
            rateBox.innerHTML += `<i class="fa-solid fa-star-half-stroke"></i>`;
        }
    });
});



