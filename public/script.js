document.getElementById("contactForm").addEventListener("submit", async function(e){
    e.preventDefault();

    const name = document.querySelector("input[type='text']").value;
    const email = document.querySelector("input[type='email']").value;
    const message = document.querySelector("textarea").value;

    const response = await fetch("/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, message })
    });

    const data = await response.json();

    if(data.success){
        alert("Message sent successfully 🚀");
        document.getElementById("contactForm").reset();
    }
});