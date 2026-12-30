1. //Get HTML Elements

const menuToggle = document.getElementById("menutoggle");
const mainNav = document.getElementById("mainNav");

const subscribeForm = document.getElementById("subscribeForm");
const formMessage = document.getElementById("formMessage");


2. //Mobile Menu

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function() {

        mainNav.classList.toggle("active");

    });

}

3. //Subscribe Form

if (subscribeForm) {

    subscribeForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();

        if (name === "" || email === "") {
            formMessage.textContent = "Please fill in all fields.";
            formMessage.style.color = "red";

            return;
        }

        formMessage.textContent =
        "Thank you, " + name + "! you have subscribed successfully.";

        formMessage.style.color = "green";

        subscribeForm.reset();

    });
}
