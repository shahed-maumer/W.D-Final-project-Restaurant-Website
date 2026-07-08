// Mobile Menu

function toggleMenu() {

    const nav = document.getElementById("nav");

    nav.classList.toggle("show");

}




// Close menu after clicking any link

document.querySelectorAll("#nav a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("nav").classList.remove("show");

    });

});





// Show payment information

function showPayment() {


    const payment = document.getElementById("payment");

    const cardInfo = document.getElementById("card-info");



    if (payment.value === "Card" || payment.value === "Online") {


        cardInfo.style.display = "flex";


    } else {


        cardInfo.style.display = "none";


    }


}





// Reservation confirmation message

const form = document.querySelector("form");


if (form) {


    form.addEventListener("submit", function(event) {


        event.preventDefault();


        alert("Your table reservation has been confirmed successfully 🍽️");


        form.reset();


        const cardInfo = document.getElementById("card-info");


        if(cardInfo){

            cardInfo.style.display = "none";

        }


    });


}