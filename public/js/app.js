const estimateForm = document.querySelector("#estimate-form");
const billTotal = document.querySelector("#bill-total");
const billDetails = document.querySelector("#bill-details");
const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");

estimateForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const units = Number(document.querySelector("#units").value);
    const rate = Number(document.querySelector("#rate").value);

    try {
        const response = await fetch("/api/estimate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ units, rate })
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || "Calculation failed.");
        billTotal.textContent = new Intl.NumberFormat("en-PK", {
            style: "currency",
            currency: "PKR",
            maximumFractionDigits: 2
        }).format(result.total);
        billDetails.textContent = result.units + " units × PKR " + result.rate.toFixed(2) + " per unit";
        const history = JSON.parse(localStorage.getItem("unitguard-history") || "[]");
        history.unshift({ units: result.units, total: result.total, date: new Date().toISOString() });
        localStorage.setItem("unitguard-history", JSON.stringify(history.slice(0, 6)));
    } catch (error) {
        billDetails.textContent = error.message;
    }
});

contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    contactStatus.textContent = "Sending...";
    const formData = new FormData(contactForm);
    const payload = Object.fromEntries(formData.entries());

    try {
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || "Message could not be sent.");
        contactStatus.textContent = result.message;
        contactForm.reset();
    } catch (error) {
        contactStatus.textContent = error.message;
    }
});
