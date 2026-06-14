```javascript
/* ==================================
   TANDOORI RESTAURANT APP.JS
================================== */

// Mobile Menu Toggle

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

if(menuBtn){
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });
}

// Close menu when link clicked

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});

// =================================
// RESERVATION SYSTEM
// =================================

const reservationForm = document.getElementById("reservationForm");

if(reservationForm){

    reservationForm.addEventListener("submit", function(e){

        e.preventDefault();

        const inputs = reservationForm.querySelectorAll("input,select");

        const reservation = {

            id: Date.now(),

            name: inputs[0].value,

            phone: inputs[1].value,

            date: inputs[2].value,

            time: inputs[3].value,

            guests: inputs[4].value,

            status: "Pending",

            createdAt: new Date().toLocaleString()

        };

        let reservations =
            JSON.parse(localStorage.getItem("reservations")) || [];

        reservations.push(reservation);

        localStorage.setItem(
            "reservations",
            JSON.stringify(reservations)
        );

        alert(
            "Table Reserved Successfully!"
        );

        sendWhatsAppBooking(reservation);

        reservationForm.reset();

    });

}

// =================================
// WHATSAPP BOOKING
// =================================

function sendWhatsAppBooking(data){

    const message =
`🍽 *New Table Reservation*

Name: ${data.name}

Phone: ${data.phone}

Date: ${data.date}

Time: ${data.time}

Guests: ${data.guests}

Restaurant: Tandoori Restaurant`;

    const whatsappURL =
`https://wa.me/919373664575?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL,"_blank");

}

// =================================
// LIVE TABLE MANAGEMENT
// =================================

const tableBoxes =
document.querySelectorAll(".table");

function updateTables(){

    tableBoxes.forEach(table => {

        const random =
            Math.floor(Math.random() * 3);

        table.classList.remove(
            "available",
            "occupied",
            "reserved"
        );

        if(random === 0){

            table.classList.add("available");

            table.innerHTML =
            table.innerHTML.split("<")[0] +
            "<br>Available";

        }

        if(random === 1){

            table.classList.add("occupied");

            table.innerHTML =
            table.innerHTML.split("<")[0] +
            "<br>Occupied";

        }

        if(random === 2){

            table.classList.add("reserved");

            table.innerHTML =
            table.innerHTML.split("<")[0] +
            "<br>Reserved";

        }

    });

}

// update every 20 seconds

setInterval(updateTables,20000);

// =================================
// REVIEW SLIDER
// =================================

const reviews = [

{
name:"Rahul Patil",
text:"Amazing food and service. Highly recommended.",
stars:"⭐⭐⭐⭐⭐"
},

{
name:"Priya Desai",
text:"Best pure veg restaurant in Miraj.",
stars:"⭐⭐⭐⭐⭐"
},

{
name:"Amit Shah",
text:"Excellent ambience and tasty food.",
stars:"⭐⭐⭐⭐⭐"
},

{
name:"Neha Kulkarni",
text:"Loved the Paneer Tikka and Biryani.",
stars:"⭐⭐⭐⭐⭐"
}

];

let reviewIndex = 0;

function createReviewSlider(){

    const reviewContainer =
    document.querySelector(".review-grid");

    if(!reviewContainer) return;

    setInterval(() => {

        reviewIndex++;

        if(reviewIndex >= reviews.length){

            reviewIndex = 0;

        }

        reviewContainer.innerHTML =

        `<div class="review-card">

            <h3>${reviews[reviewIndex].stars}</h3>

            <p>
            ${reviews[reviewIndex].text}
            </p>

            <b>
            ${reviews[reviewIndex].name}
            </b>

        </div>`;

    },5000);

}

createReviewSlider();

// =================================
// SCROLL ANIMATION
// =================================

const observer =
new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.15
});

document
.querySelectorAll(
".special-card,.menu-card,.review-card,.contact-card,.table"
)
.forEach(item => {

item.classList.add("hidden");

observer.observe(item);

});

// =================================
// SAVE CUSTOMER DATA
// =================================

function saveCustomer(data){

let customers =
JSON.parse(
localStorage.getItem("customers")
) || [];

customers.push(data);

localStorage.setItem(
"customers",
JSON.stringify(customers)
);

}

// =================================
// SALES MODULE
// =================================

function addSale(amount){

let sales =
JSON.parse(
localStorage.getItem("sales")
) || [];

sales.push({

amount: amount,

date: new Date().toLocaleDateString()

});

localStorage.setItem(
"sales",
JSON.stringify(sales)
);

}

// =================================
// ADMIN ANALYTICS
// =================================

function getReservationCount(){

let reservations =
JSON.parse(
localStorage.getItem("reservations")
) || [];

return reservations.length;

}

function getCustomerCount(){

let customers =
JSON.parse(
localStorage.getItem("customers")
) || [];

return customers.length;

}

function getTotalSales(){

let sales =
JSON.parse(
localStorage.getItem("sales")
) || [];

let total = 0;

sales.forEach(item => {

total += Number(item.amount);

});

return total;

}
function loadAdmin(){

let orders = JSON.parse(localStorage.getItem("orders")) || [];

document.getElementById("totalOrders").innerText = orders.length;

let total = 0;

orders.forEach(o => total += o.price);

document.getElementById("totalSales").innerText = total;

let box = document.getElementById("adminOrders");

box.innerHTML = "";

orders.forEach(o => {

box.innerHTML += `
<div>
<p>${o.item} - ₹${o.price}</p>
<p>Status: ${o.status}</p>
</div>
`;

});

}
// =================================
// DASHBOARD CARDS
// =================================

function updateDashboard(){

const reservationCard =
document.getElementById("totalReservations");

const customerCard =
document.getElementById("totalCustomers");

const salesCard =
document.getElementById("totalSales");

if(reservationCard){

reservationCard.innerText =
getReservationCount();

}

if(customerCard){

customerCard.innerText =
getCustomerCount();

}

if(salesCard){

salesCard.innerText =
"₹" + getTotalSales();

}

}

updateDashboard();

// =================================
// CHEF PANEL SYSTEM
// =================================

function addOrder(order){

let orders =
JSON.parse(
localStorage.getItem("orders")
) || [];

orders.push({

id: Date.now(),

item: order,

status: "Pending"

});

localStorage.setItem(
"orders",
JSON.stringify(orders)
);

}

function getOrders(){

return JSON.parse(
localStorage.getItem("orders")
) || [];

}

// =================================
// PAGE LOADER
// =================================

window.addEventListener("load", () => {

document.body.classList.add("loaded");
window.onload = () => {

if(document.getElementById("ordersBox")){
loadChefOrders();
}

if(document.getElementById("adminOrders")){
loadAdmin();
}

};
});

// =================================
// CURRENT YEAR AUTO
// =================================

const yearElement =
document.getElementById("year");

if(yearElement){

yearElement.textContent =
new Date().getFullYear();

}

// =================================
// DEBUG LOG
// =================================

console.log(
"Tandoori Restaurant System Loaded Successfully"
);
```
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let reservations = JSON.parse(localStorage.getItem("reservations")) || [];
function placeOrder(item, price){

const order = {
id: Date.now(),
item,
price,
status: "Pending",
time: new Date().toLocaleTimeString()
};

let orders = JSON.parse(localStorage.getItem("orders")) || [];

orders.push(order);

localStorage.setItem("orders", JSON.stringify(orders));

alert("Order Placed Successfully!");
}