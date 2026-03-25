let currentStep = 0;
let steps = document.querySelectorAll(".step");

function showStep(index) {
    steps.forEach((step, i) => {
        step.classList.remove("active");
        if (i === index) step.classList.add("active");
    });
}

function nextStep() {
    currentStep++;
    showStep(currentStep);
}

function prevStep() {
    currentStep--;
    showStep(currentStep);
}

document.getElementById("surveyForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let data = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        contact: document.getElementById("contact").value,
        location: document.getElementById("location").value,
        education: document.getElementById("education").value,
        schools: document.getElementById("schools").value,
        career: document.getElementById("career").value,
        guidance: document.getElementById("guidance").value,
        challenges: document.getElementById("challenges").value,
        online: document.getElementById("online").value
    };

    // Save data
    localStorage.setItem("surveyData", JSON.stringify(data));

    document.getElementById("message").innerText =
        "✅ Submission successful! Your response has been saved.";

    this.reset();
    currentStep = 0;
    showStep(currentStep);
});

// Initialize first step
showStep(currentStep);