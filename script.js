const toggleIngredientsBtn = document.getElementById("toggle-ingredients");
const ingredientsList = document.querySelector(".ingredients");

const toggleStepsBtn = document.getElementById("toggle-steps");
const stepsList = document.querySelector(".steps");

const startCookingBtn = document.getElementById("start-cooking");
const nextStepBtn = document.getElementById("next-step");

const progressBar = document.querySelector(".progress");
const allSteps = document.querySelectorAll(".steps li");

let currentStep = 0;

toggleIngredientsBtn.addEventListener("click", () => {
  ingredientsList.classList.toggle("hidden");
  toggleIngredientsBtn.textContent = ingredientsList.classList.contains("hidden")
    ? "Show Ingredients"
    : "Hide Ingredients";
});

toggleStepsBtn.addEventListener("click", () => {
  stepsList.classList.toggle("hidden");
  toggleStepsBtn.textContent = stepsList.classList.contains("hidden")
    ? "Show Steps"
    : "Hide Steps";
});

startCookingBtn.addEventListener("click", () => {
  if (allSteps.length === 0) return;
  currentStep = 0;

  allSteps.forEach(step => step.classList.remove("active"));
  progressBar.style.width = "0%";

  allSteps[currentStep].classList.add("active");
  progressBar.style.width = `${((currentStep + 1) / allSteps.length) * 100}%`;

  nextStepBtn.disabled = false;
});

nextStepBtn.addEventListener("click", () => {
  if (currentStep < allSteps.length - 1) {
    allSteps[currentStep].classList.remove("active");
    currentStep++;
    allSteps[currentStep].classList.add("active");

    progressBar.style.width = `${((currentStep + 1) / allSteps.length) * 100}%`;
  } else {
    allSteps[currentStep].classList.remove("active");
    progressBar.style.width = "100%";
    alert("🎉 All steps completed! Enjoy your Chocolate Cake!");
    nextStepBtn.disabled = true;
  }
});
