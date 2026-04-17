let hamburger = document.querySelector(".hamburger");
let links = document.querySelector(".links");

hamburger.addEventListener("click", () => {
    links.classList.toggle("active");
});
let buyBtn = document.querySelector(".hero button");
buyBtn.addEventListener("click", () => {
    document.querySelector("#pricing").scrollIntoView({ behavior: "smooth" });
});


const contactForm = document.querySelector(".contact form");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault(); 
    const name = contactForm.querySelector("input[type='text']").value;
    const email = contactForm.querySelector("input[type='email']").value;

    if(name === "" || email === ""){
        alert("Please fill in your name and email!");
    } else{
        alert("Thank you " + name + "! We received your message.");
        contactForm.reset(); 
    }
});

const cards = document.querySelectorAll(".card, .price-card");

window.addEventListener("scroll", () => {
    cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const screenHeight = window.innerHeight / 1.3;

        if(cardTop < screenHeight){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
            card.style.transition = "0.6s ease-in-out";
        } else {
            card.style.opacity = "0";
            card.style.transform = "translateY(50px)";
        }
    });
});
