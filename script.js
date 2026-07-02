/*=====================================
        STICKY HEADER EFFECT
=====================================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "#ffffff";
        header.style.boxShadow = "0 15px 40px rgba(0,0,0,.15)";
        header.style.transition = ".3s";

    } else {

        header.style.background = "#ffffff";
        header.style.boxShadow = "0 15px 40px rgba(0,0,0,.08)";

    }

});


/*=====================================
      SMOOTH SCROLL NAVIGATION
=====================================*/

document.querySelectorAll('nav a').forEach(link => {

    link.addEventListener('click', function (e) {

        const href = this.getAttribute('href');

        if (href.startsWith("#")) {

            e.preventDefault();

            const target = document.querySelector(href);

            if (target) {

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        }

    });

});


/*=====================================
       SCROLL REVEAL ANIMATION
=====================================*/

const revealElements = document.querySelectorAll(

    ".section, .why, .destinations, .cta, footer"

);

const revealOnScroll = () => {

    revealElements.forEach(el => {

        const windowHeight = window.innerHeight;

        const top = el.getBoundingClientRect().top;

        if (top < windowHeight - 100) {

            el.classList.add("show");

        }

    });

};

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


/*=====================================
      HERO SEARCH BUTTON
=====================================*/

const searchBtn = document.querySelector(".search-box button");

if (searchBtn) {

    searchBtn.addEventListener("click", () => {

        const destination =
            document.querySelectorAll(".search-box input")[0].value;

        const date =
            document.querySelectorAll(".search-box input")[1].value;

        const category =
            document.querySelector(".search-box select").value;

        if (destination === "") {

            alert("Please enter a destination.");

            return;

        }

        alert(
            `Searching...\n\nDestination: ${destination}\nDate: ${date}\nCategory: ${category}`
        );

    });

}


/*=====================================
       CARD HOVER EFFECT
=====================================*/

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.transform =
            `perspective(800px)
             rotateX(${-(y - rect.height / 2) / 25}deg)
             rotateY(${(x - rect.width / 2) / 25}deg)
             scale(1.04)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "rotateX(0) rotateY(0) scale(1)";

    });

});


/*=====================================
        DESTINATION HOVER
=====================================*/

document.querySelectorAll(".place").forEach(place => {

    place.addEventListener("mouseenter", () => {

        place.style.transition = ".4s";

    });

});


/*=====================================
         BUTTON RIPPLE EFFECT
=====================================*/

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        const rect = this.getBoundingClientRect();

        ripple.style.left = e.clientX - rect.left + "px";
        ripple.style.top = e.clientY - rect.top + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});


/*=====================================
        COUNTER ANIMATION
=====================================*/

const counters = document.querySelectorAll("[data-count]");

function runCounters() {

    counters.forEach(counter => {

        const target = +counter.dataset.count;

        let current = 0;

        const increment = target / 120;

        const update = () => {

            current += increment;

            if (current < target) {

                counter.innerText = Math.floor(current);

                requestAnimationFrame(update);

            } else {

                counter.innerText = target;

            }

        };

        update();

    });

}

runCounters();


/*=====================================
        ACTIVE NAV LINK
=====================================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*=====================================
        BACK TO TOP
=====================================*/

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

Object.assign(topBtn.style, {
    position: "fixed",
    right: "30px",
    bottom: "30px",
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    border: "none",
    background: "#204a43",
    color: "#fff",
    fontSize: "22px",
    cursor: "pointer",
    display: "none",
    zIndex: "9999",
    boxShadow: "0 10px 25px rgba(0,0,0,.2)"
});

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*=====================================
         PAGE LOADER
=====================================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = ".6s";

        document.body.style.opacity = "1";

    }, 100);

});


/*=====================================
            CONSOLE MESSAGE
=====================================*/

console.log("%cWelcome to Aviatour!", "font-size:20px;color:#204a43;font-weight:bold;");