"use strict";

// Datastruktur for vores OOUX-model repræsenteret med javascript
const products = [
    {name: "iPhone17", price: 8999, color: "Black"},
    {name: "Samsung Galaxy S5", price: 6700, color: "White"},
    {name: "OnePlus 6", price: 5999, color: "Purple"},
    {name: "iPhone15", price: 5500, color: "Black"}
];

// Henter DOM elementer og tildeler dem et passende variabelnavn
const displayDataBtn = document.getElementById("displayData");
const resetDataBtn = document.getElementById("resetData");

displayDataBtn.addEventListener("click", function() {
    let productDetails = "";

    products.forEach( item => {
       productDetails += `
            <div class="generated-card">
                <p>Productname: ${item.name}</p>
                <p>Price: ${item.price}</p>
                <p>Color: ${item.color}</p>
            </div>
        `
    });
    document.getElementById("container").innerHTML = productDetails;
});


resetDataBtn.addEventListener("click", function() {
    container.innerHTML = "";
});




