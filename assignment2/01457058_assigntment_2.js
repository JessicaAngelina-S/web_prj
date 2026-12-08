const cards = document.querySelectorAll("[data-detail]");
const details = document.querySelectorAll(".productsdet");

for(const card of cards){
    card.addEventListener("click", () => {
        for(const detail of details ){
            detail.hidden =true;
        }
        const selected = document.getElementById(card.dataset.detail);
        selected.hidden = false;
    });
}

