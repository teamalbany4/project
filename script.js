// Destination card interaction
const destinationCards = document.querySelectorAll(".card");
const destinationMessage = document.getElementById("destination-message");

destinationCards.forEach((card) => {
  card.addEventListener("click", () => {
    const selectedDestination = card.dataset.destination;
    destinationMessage.textContent = `You selected ${selectedDestination}.`;
  });
});

// Budget calculator
const calculateBtn = document.getElementById("calculate-btn");
const tripChoice = document.getElementById("trip-choice");
const travelerCount = document.getElementById("traveler-count");
const budgetMessage = document.getElementById("budget-message");

// Major Function for the project/web application
function calculateTripTotal() {
  const tripCost = Number(tripChoice.value);
  const travelers = Number(travelerCount.value);
  const tripName = tripChoice.options[tripChoice.selectedIndex].text;

  if (!travelers || travelers < 1) {
    budgetMessage.textContent = "Please enter at least 1 traveler.";
    return;
  }

  const totalCost = tripCost * travelers;
  budgetMessage.textContent =
    `Estimated total for ${travelers} traveler${travelers === 1 ? "" : "s"} to ${tripName}: $${totalCost}`;
}

if (calculateBtn) {
  calculateBtn.addEventListener("click", calculateTripTotal);
}

// Contact form interaction
const contactForm = document.querySelector("form");
const formMessage = document.getElementById("form-message");
const fullNameInput = document.getElementById("name");
const emailInput = document.getElementById("email");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = fullNameInput.value.trim();
    const email = emailInput.value.trim();

    if (fullName === "" || email === "") {
      formMessage.textContent = "Please complete your name and email before submitting.";
      return;
    }

    formMessage.textContent = `Thanks, ${fullName}! Your form was submitted successfully.`;
  });
}