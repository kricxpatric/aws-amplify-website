document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    // For now just testing frontend
    document.getElementById("response").innerText =
        "Form submitted successfully!";
    
    console.log(name, email, message);
});
