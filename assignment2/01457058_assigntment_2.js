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
    if (quantity<bunnystock){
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
    if (quantity<dogstock){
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
    if (quantity<giraffestock){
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
    if (quantity<racoonstock){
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
    if (quantity<moosestock){
        mq.value =quantity +1;
updatemTotal();
    }
});


const items = document.getElementById("cart-items");

function setaddtocart(detailid, price) {
    const detail =document.getElementById(detailid);
    const addbutton = detail.querySelector(".add");
    const quantityinput = detail.querySelector(".quantity");
    const stock = Number(detail.querySelector(".stock").textContent);
    const productname =detail.querySelector("h2").textContent;

    let incart= 0;
    let row;

    addbutton.addEventListener("click", () => {
        const selected =Number(quantityinput.value)
        if(incart +selected>stock){
            alert(`Quantity of ${productname} exceeds stocks`);
            return;
        }

        if(!row){
            row =items.insertrow();

            const photo =detail.querySelector("img").cloneNode();

            photo.width =60;
            
            row.insertcell().append(photo, " ", productname);
            row.insertcell();
            row.insertcell();
        }


        incart += selected;
        row.cells[1].textContent =incart;
        row.cells[2].textContent = `NT$${incart *price}`;

    });


}


setaddtocart("bunny", 200);
setaddtocart("doggy", 230);
setaddtocart("giraffe", 240);
setaddtocart("racoon", 190);
setaddtocart("moose", 220);

function updatestock() {
    document.querySelectorAll(".productsdet").forEach(details => {

        const name = details.querySelector("h2").textContent.trim();
        const stock = getStock(name);
        const button = details.querySelector(".add-cart");

        details.querySelector(".stock").textContent = stock;

        if (stock <= 0) {
            button.disabled = true;
            button.textContent = "Sold Out";
        } else {
            button.disabled = false;
            button.textContent = "Add to cart";
        }
    });
}