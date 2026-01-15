const navbar = document.getElementById("navbar");

if (navbar) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      navbar.classList.add("fixed");
    } else {
      navbar.classList.remove("fixed");
    }
  });
}


const buttons = document.querySelectorAll(".class-buttons button");
const classImage = document.getElementById("classImage");
const classTitle = document.getElementById("classTitle");

const data = {
  yoga: "images/yoga.jpg",
  group: "images/group.webp",
  solo: "images/solo.jpg",
  stretching: "images/stret.webp"
};

buttons.forEach(button => {
  button.addEventListener("click", () => {

    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const key = button.dataset.class;
    classImage.src = data[key];
    classTitle.innerText = button.innerText;
  });
});


const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const bmiValue = document.getElementById("bmiValue");
const bmiText = document.getElementById("bmiText");
const bmiArrow = document.getElementById("bmiArrow");

function calculateBMI() {
  const height = heightInput.value / 100;
  const weight = weightInput.value;

  if (!height || !weight) return;

  const bmi = weight / (height * height);
  const result = bmi.toFixed(2);

  bmiValue.innerText = result;

  let text = "";
  let position = 0;

  if (bmi < 18.5) {
    text = "Underweight";
    position = "8%";
  } else if (bmi < 25) {
    text = "Normal";
    position = "28%";
  } else if (bmi < 30) {
    text = "Overweight";
    position = "48%";
  } else if (bmi < 35) {
    text = "Obese";
    position = "68%";
  } else {
    text = "Extremely Obese";
    position = "88%";
  }

  bmiText.innerText = text;
  bmiArrow.style.left = position;
}

if (heightInput && weightInput) {
  heightInput.addEventListener("input", calculateBMI);
  weightInput.addEventListener("input", calculateBMI);
}


function addToCart() {
    alert("Ürün sepete eklendi!");
}
