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

// bunny=============================================================

const bunnystock = 9;
const bunnydetail = document.getElementById("bunny");
bunnydetail.querySelector(".stock").textContent = bunnystock;

const bunnyq= bunnydetail.querySelector(".quantity");

const bunnyprice = 200;
const bunnytotal = bunnydetail.querySelector(".total");
function updateBunnyTotal(){
    const quantity =Number (bunnyq.value);
    bunnytotal.textContent= `NT$${bunnyprice*quantity}`;
}

updateBunnyTotal();


const bunnymin = bunnydetail.querySelector(".minus");
const bunnyplus = bunnydetail.querySelector(".plus");

bunnymin.addEventListener("click", () => {
    const quantity = Number(bunnyq.value);
    if (quantity>1){
        bunnyq.value =quantity -1;
updateBunnyTotal();
    }
});

bunnyplus.addEventListener("click", () => {
    const quantity = Number(bunnyq.value);
    if (quantity<Number(bunnydetail.querySelector(".stock").textContent)){
        bunnyq.value =quantity +1;
updateBunnyTotal();
    }
});

// dog=============================================================

const dogstock = 13;
const dogdetail = document.getElementById("dog");
dogdetail.querySelector(".stock").textContent = dogstock;
const dogq= dogdetail.querySelector(".quantity");

const dogprice = 230;
const dogtotal = dogdetail.querySelector(".total");
function updatedogTotal(){
    const quantity =Number (dogq.value);
    dogtotal.textContent= `NT$${dogprice*quantity}`;
}

updatedogTotal();


const dogmin = dogdetail.querySelector(".minus");
const dogplus = dogdetail.querySelector(".plus");

dogmin.addEventListener("click", () => {
    const quantity = Number(dogq.value);
    if (quantity>1){
        dogq.value =quantity -1;
updatedogTotal();
    }
});

dogplus.addEventListener("click", () => {
    const quantity = Number(dogq.value);
    if (quantity<Number(dogdetail.querySelector(".stock").textContent)){
        dogq.value =quantity +1;
updatedogTotal();
    }
});

// giraffe======================================================================

const giraffestock = 5;
const giraffedetail = document.getElementById("giraffe");
giraffedetail.querySelector(".stock").textContent = giraffestock;

const gq= giraffedetail.querySelector(".quantity");

const giraffeprice = 240;
const gtotal = giraffedetail.querySelector(".total");
function updategTotal(){
    const quantity =Number (gq.value);
    gtotal.textContent= `NT$${giraffeprice*quantity}`;
}

updategTotal();

const gm = giraffedetail.querySelector(".minus");
const gp = giraffedetail.querySelector(".plus");

gm.addEventListener("click", () => {
    const quantity = Number(gq.value);
    if (quantity>1){
        gq.value =quantity -1;
updategTotal();
    }
});

gp.addEventListener("click", () => {
    const quantity = Number(gq.value);
    if (quantity<Number(giraffedetail.querySelector(".stock").textContent)){
        gq.value =quantity +1;
updategTotal();
    }
});

// racoon =======================================================================

const racoonstock = 7;
const racoondetail = document.getElementById("racoon");
racoondetail.querySelector(".stock").textContent = racoonstock;

const rq= racoondetail.querySelector(".quantity");

const rprice = 190;
const rtotal = racoondetail.querySelector(".total");
function updaterTotal(){
    const quantity =Number (rq.value);
    rtotal.textContent= `NT$${rprice*quantity}`;
}

updaterTotal();

const rm = racoondetail.querySelector(".minus");
const rp = racoondetail.querySelector(".plus");

rm.addEventListener("click", () => {
    const quantity = Number(rq.value);
    if (quantity>1){
        rq.value =quantity -1;
updaterTotal();
    }
});

rp.addEventListener("click", () => {
    const quantity = Number(rq.value);
    if (quantity<Number(racoondetail.querySelector(".stock").textContent)){
        rq.value =quantity +1;
updaterTotal();
    }
});

// moose==================================================================================

const moosestock = 14;
const moosedetail = document.getElementById("moose");
moosedetail.querySelector(".stock").textContent = moosestock;

const mq= moosedetail.querySelector(".quantity");

const mprice = 220;
const mtotal = moosedetail.querySelector(".total");
function updatemTotal(){
    const quantity =Number (mq.value);
    mtotal.textContent= `NT$${mprice*quantity}`;
}

updatemTotal();

const mm = moosedetail.querySelector(".minus");
const mp = moosedetail.querySelector(".plus");

mm.addEventListener("click", () => {
    const quantity = Number(mq.value);
    if (quantity>1){
        mq.value =quantity -1;
updatemTotal();
    }
});

mp.addEventListener("click", () => {
    const quantity = Number(mq.value);
    if (quantity<Number(moosedetail.querySelector(".stock").textContent)){
        mq.value =quantity +1;
updatemTotal();
    }
});


const items = document.getElementById("cart-items");

let cart = JSON.parse(localStorage.getItem("cart")) || {};
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateGrandTotal() {
    let total = 0;

    for (const row of items.rows) {
        total += Number(row.dataset.total);
    }

    document.getElementById("grand-total").textContent = `NT$${total}`;
}


function setaddtocart(detailid, price) {
    const detail =document.getElementById(detailid);
    const addbutton = detail.querySelector(".add");
    const quantityinput = detail.querySelector(".quantity");
    const stockdisplay= detail.querySelector(".stock");
    const stock = Number(stockdisplay.textContent);
    const productname =detail.querySelector("h2").textContent;
    const plus = detail.querySelector(".plus");
    const minus = detail.querySelector(".minus");

    let incart= cart[detailid] ||0;
    let row;

    function updatestock() {
        const remaining = stock - incart;

        stockdisplay.textContent = remaining;

        if (remaining === 0) {
            addbutton.disabled = true;
            addbutton.textContent = "Sold Out";

            quantityinput.value = 0;

            plus.disabled = true;
            minus.disabled = true;
        } else {
            addbutton.disabled = false;
            addbutton.textContent = "Add to cart";

            plus.disabled = false;
            minus.disabled = false;

            if (Number(quantityinput.value) > remaining) {
                quantityinput.value = remaining;
            }

            if (Number(quantityinput.value) < 1) {
                quantityinput.value = 1;
            }
        }

        detail.querySelector(".total").textContent =`NT$${Number(quantityinput.value) * price}`;
    }

    //update cart ====================================

    function updateCart() {
        if (incart === 0) {
            if (row) {
                row.remove();
                row = undefined;
            }

            delete cart[detailid];

        } else {
            if (!row) {
                row = items.insertRow();

                const photo = detail.querySelector("img").cloneNode();

                photo.width = 60;

                row.insertCell().append(photo, " ", productname);
                row.insertCell();
                row.insertCell();

                // REMOVE ITEM
                const remove = document.createElement("button");
                remove.textContent = "Remove";

                row.insertCell().append(remove);

                remove.addEventListener("click", () => {
                    incart = 0;
                    updateCart();
                });
            }

            // cart quantity button==================

            const cartminus = document.createElement("button");
            cartminus.textContent = "-";

            const cartplus = document.createElement("button");
            cartplus.textContent = "+";

            cartplus.disabled = incart >= stock;

            cartminus.addEventListener("click", () => {
                incart--;
                updateCart();
            });

            cartplus.addEventListener("click", () => {
                if (incart < stock) {
                    incart++;
                    updateCart();
                }
            });

            row.cells[1].textContent = "";
            row.cells[1].append(cartminus, ` ${incart} `, cartplus);

            row.cells[2].textContent = `NT$${incart * price}`;

            row.dataset.total = incart * price;

            cart[detailid] = incart;
        }

        updatestock();
        updateGrandTotal();
        saveCart();
    }

    // add button =====================================

    addbutton.addEventListener("click", () => {
        const selected = Number(quantityinput.value);

        if (selected <= 0 || incart + selected > stock) {
            alert(`Quantity of ${productname} exceeds stocks`);
            return;
        }

        incart += selected;

        updateCart();
    });


    updateCart();
}

setaddtocart("bunny", 200, updateBunnyTotal);
setaddtocart("dog", 230, updatedogTotal);
setaddtocart("giraffe", 240, updategTotal);
setaddtocart("racoon", 190, updaterTotal);
setaddtocart("moose", 220, updatemTotal);


