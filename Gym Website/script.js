// 1. MOBILE MENU HAMBURGER SYSTEM
const mobileMenu = document.getElementById("mobile-menu");
const navList = document.getElementById("nav-list");

mobileMenu.addEventListener("click", () => {
  navList.classList.toggle("active");
});

// Hide menu after clicking a link on mobile
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navList.classList.remove("active");
  });
});

// 2. INTERACTIVE FAQ ACCORDION LOGIC
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const item = question.parentElement;
    item.classList.toggle("active");
  });
});

// 3. COMPLETE SUPPLEMENT STORE CART LOGIC (Buy Option)
let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  updateCartUI();
}

function updateCartUI() {
  // Update counter badge
  document.getElementById("cart-count").innerText = cart.length;

  const container = document.getElementById("cart-items-container");
  const totalSpan = document.getElementById("cart-total-price");

  if (cart.length === 0) {
    container.innerHTML = `<p style="color: var(--text-muted);">Your cart is empty.</p>`;
    totalSpan.innerText = "0";
    return;
  }

  container.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    container.innerHTML += `
            <div class="cart-row">
                <span>${item.name}</span>
                <strong>₹${item.price}</strong>
            </div>
        `;
  });

  totalSpan.innerText = total;
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Thank you for buying from IRON PUMP! Your order has been received.");
  cart = [];
  updateCartUI();
  closeModal("cart-modal");
}

// 4. MODALS MANAGEMENT (Sign In & Cart View)
function openModal(modalId) {
  document.getElementById(modalId).style.display = "flex";
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none";
}

// Close modals if user clicks outside content box
window.onclick = function (event) {
  if (event.target.classList.contains("modal")) {
    event.target.style.display = "none";
  }
};

// 5. THEME TOGGLE LOGIC (Dark & Light)
const themeToggleBtn = document.getElementById("theme-toggle");
const body = document.body;

themeToggleBtn.addEventListener("click", () => {
  if (body.classList.contains("dark-theme")) {
    body.classList.remove("dark-theme");
    body.classList.add("light-theme");
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    body.classList.remove("light-theme");
    body.classList.add("dark-theme");
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
});

// 6. WORKOUT SCHEDULE SWITCHER
const schedules = {
  mon: [
    {
      time: "06:00 AM - 08:00 AM",
      workout: "Chest & Triceps (Heavy Muscle Build)",
    },
    { time: "05:00 PM - 08:00 PM", workout: "Crossfit & Powerlifting" },
  ],
  wed: [
    {
      time: "06:00 AM - 08:00 AM",
      workout: "Back & Biceps (Widening & Pumps)",
    },
    {
      time: "05:00 PM - 08:00 PM",
      workout: "High Intensity Strength Training",
    },
  ],
  fri: [
    {
      time: "06:00 AM - 08:00 AM",
      workout: "Legs Day (Squats & Quad Destruction)",
    },
    { time: "05:00 PM - 08:00 PM", workout: "Shoulders & Shrugs + Steam Bath" },
  ],
};

// 🎯 FIX: Yahan humne function me 'event' parameter explicitly pass kiya hai taaki crash na ho
function switchSchedule(event, day) {
  const buttons = document.querySelectorAll(".tab-btn");
  buttons.forEach((btn) => btn.classList.remove("active"));

  if (event && event.target) {
    event.target.classList.add("active");
  }

  const box = document.getElementById("schedule-box");
  box.innerHTML = "";

  schedules[day].forEach((item) => {
    box.innerHTML += `
            <div class="schedule-item">
                <strong>${item.time}</strong>
                <p>${item.workout}</p>
            </div>
        `;
  });
}

// 7. BMI CALCULATOR LOGIC
function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const heightCm = parseFloat(document.getElementById("height").value);

  if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
    alert("Please enter valid details.");
    return;
  }

  const heightM = heightCm / 100;
  const bmi = (weight / (heightM * heightM)).toFixed(1);

  const bmiValueSpan = document.getElementById("bmi-value");
  const bmiStatusP = document.getElementById("bmi-status");

  bmiValueSpan.innerText = bmi;

  if (bmi < 18.5) {
    bmiStatusP.innerText =
      "Underweight - You need more protein and a proper diet! 💪";
    bmiValueSpan.style.color = "#33b5e5";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    bmiStatusP.innerText = "Normal Weight - You're perfectly fit! 🔥";
    bmiValueSpan.style.color = "#00ff00";
  } else if (bmi >= 25 && bmi <= 29.9) {
    bmiStatusP.innerText =
      "Overweight - Come to the gym, let's turn fat into fit! 🏋️‍♂️";
    bmiValueSpan.style.color = "#ffbb33";
  } else {
    bmiStatusP.innerText = "Obese - You may be at risk for health problems! 🎯";
    bmiValueSpan.style.color = "#ff3333";
  }
}

// DUAL AUTH MODAL TABS SWITCHER (Login <-> Register)
function switchAuthTab(tabType) {
  const loginZone = document.getElementById("login-form-zone");
  const registerZone = document.getElementById("register-form-zone");
  const loginBtn = document.getElementById("login-tab-btn");
  const registerBtn = document.getElementById("register-tab-btn");

  if (tabType === "login") {
    loginZone.style.display = "block";
    registerZone.style.display = "none";
    loginBtn.classList.add("active");
    registerBtn.classList.remove("active");
  } else if (tabType === "register") {
    loginZone.style.display = "none";
    registerZone.style.display = "block";
    loginBtn.classList.remove("active");
    registerBtn.classList.add("active");
  }
}

// ==========================================
// REAL REGISTER & LOGIN LOGIC (LOCALSTORAGE)
// ==========================================

// 1. REGISTER FUNCTION
function handleRegister(event) {
  event.preventDefault(); // Page refresh hone se rokne ke liye

  // Form ke inputs ki values ko read karna
  const name = event.target.elements[0].value;
  const email = event.target.elements[1].value.trim().toLowerCase();
  const phone = event.target.elements[2].value;
  const password = event.target.elements[3].value;

  // Check karna ki kya yeh email pehle se register hai?
  const existingUser = localStorage.getItem(email);

  if (existingUser) {
    alert(
      "❌ This email address is already registered! Please use a different one.",
    );
    return;
  }

  // User ka data object bana kar save karna
  const userData = {
    fullName: name,
    userEmail: email,
    userPhone: phone,
    userPassword: password,
  };

  // Data ko LocalStorage me save karna
  localStorage.setItem(email, JSON.stringify(userData));

  alert("🎉 Account created successfully! You can now sign in.");

  // Account bante hi automatic Login tab par shift karna
  switchAuthTab("login");
  event.target.reset(); // Form khali karna
}

// 2. LOGIN FUNCTION
function handleLogin(event) {
  event.preventDefault();

  const email = event.target.elements[0].value.trim().toLowerCase();
  const password = event.target.elements[1].value;

  // Database (LocalStorage) se check karna
  const savedUserData = localStorage.getItem(email);

  // Agar account nahi mila toh error dikhana
  if (!savedUserData) {
    alert(
      "❌ Error: No account found! Please go to the 'Register' tab and create an account first.",
    );
    return;
  }

  const user = JSON.parse(savedUserData);

  // Password match check karna
  if (user.userPassword === password) {
    alert(`🔓 Welcome back, ${user.fullName}! Logged In Successfully.`);
    closeModal("signin-modal");
    event.target.reset();

    // Header me "Sign In" button par user ka naam dikhana
    document.querySelector(".btn-nav").innerHTML =
      `<i class="fa-solid fa-user-check"></i> Hi, ${user.fullName.split(" ")[0]}`;
  } else {
    alert("❌ Error: Wrong password! Please enter the correct password.");
  }
}

// ==========================================
// ADVANCED INTERACTIVE GYM FEATURES
// ==========================================

// 1. LIVE WORKOUT PLAN GENERATOR LOGIC
function generateWorkoutPlan() {
  const goal = document.getElementById("user-fitness-goal").value;
  const planBox = document.getElementById("generated-plan-box");

  let planHTML = "";

  if (goal === "build") {
    planHTML = `
      <h4 style="color: #ff3333; margin-bottom: 8px; font-size: 18px;">💪 Muscle Hypertrophy Engine Routine:</h4>
      <p style="margin-bottom: 5px;"><strong>Frequency:</strong> 4-5 Days a Week (Push/Pull/Legs Split)</p>
      <p style="margin-bottom: 5px;"><strong>Volume:</strong> 3-4 Sets x 8-12 Reps (Progressive Overload)</p>
      <p style="color: var(--text-muted); font-size: 14px; margin-top: 10px;">💡 <em>Pro Tip: Consume 1.6g to 2g of Protein per kg of body weight for fast muscle recovery.</em></p>
    `;
  } else if (goal === "lean") {
    planHTML = `
      <h4 style="color: #ff3333; margin-bottom: 8px; font-size: 18px;">🔥 Fat Incinerator & Shred Program:</h4>
      <p style="margin-bottom: 5px;"><strong>Frequency:</strong> 5-6 Days a Week (HIIT + Weight Training)</p>
      <p style="margin-bottom: 5px;"><strong>Volume:</strong> 4 Sets x 15-20 Reps (Keep heart rate elevated)</p>
      <p style="color: var(--text-muted); font-size: 14px; margin-top: 10px;">💡 <em>Pro Tip: Stay in a 300-500 calorie deficit and focus on steady-state fast cardio in the morning.</em></p>
    `;
  } else if (goal === "strength") {
    planHTML = `
      <h4 style="color: #ff3333; margin-bottom: 8px; font-size: 18px;">🏋️‍♂️ Powerlifting & Compound Strength Matrix:</h4>
      <p style="margin-bottom: 5px;"><strong>Frequency:</strong> 3-4 Days a Week (Squat, Bench, Deadlift focus)</p>
      <p style="margin-bottom: 5px;"><strong>Volume:</strong> 5 Sets x 3-5 Reps (High intensity, longer recovery rests)</p>
      <p style="color: var(--text-muted); font-size: 14px; margin-top: 10px;">💡 <em>Pro Tip: Supplement with Creatine Monohydrate to increase your instant ATP energy burst.</em></p>
    `;
  }

  planBox.innerHTML = planHTML;
  planBox.style.display = "block";
}

// 2. DYNAMIC REAL-TIME USER REVIEW SYSTEM WITH LOCALSTORAGE
// Page load hote hi agar pehle se koi saved user reviews hain to unhe dikhana
document.addEventListener("DOMContentLoaded", () => {
  loadSavedReviews();
  calculateMembershipPrice(); // Init Pricing calculator default value
});

function addUserReview(event) {
  event.preventDefault();

  const nameInput = document.getElementById("review-name");
  const textInput = document.getElementById("review-text");

  const newReview = {
    name: nameInput.value,
    text: textInput.value,
    date: new Date().toLocaleDateString(),
  };

  // LocalStorage se puraane review nikalna
  let currentReviews = JSON.parse(localStorage.getItem("gymUserReviews")) || [];
  currentReviews.unshift(newReview); // Naya review top par rakhna

  localStorage.setItem("gymUserReviews", JSON.stringify(currentReviews));

  // Reload UI
  loadSavedReviews();

  // Form reset karna
  nameInput.value = "";
  textInput.value = "";
  alert("🌟 Thank you! Your review has been updated live in our feeds.");
}

function loadSavedReviews() {
  const reviewsGrid = document.getElementById("dynamic-reviews-grid");
  if (!reviewsGrid) return;

  let savedReviews = JSON.parse(localStorage.getItem("gymUserReviews")) || [];

  // Agar koi custom review nahi hai, toh automatic 1 sample reviews daal dete hain default ke liye
  if (savedReviews.length === 0) {
    savedReviews = [
      {
        name: "Rahul Sharma",
        text: "Best hardcore gym environment in town! The supplement products deliver ultimate pumps.",
        date: "12/05/2026",
      },
    ];
  }

  reviewsGrid.innerHTML = "";
  savedReviews.forEach((rev) => {
    reviewsGrid.innerHTML += `
      <div style="background: var(--card-bg); padding: 25px; border-radius: 8px; border: 1px solid var(--border-color); position: relative;">
        <p style="font-style: italic; color: var(--text-muted); margin-bottom: 15px;">"${rev.text}"</p>
        <h4 style="color: #ff3333; font-size: 16px;">- ${rev.name}</h4>
        <small style="color: gray; display: block; margin-top: 5px; font-size: 11px;">Posted on: ${rev.date}</small>
      </div>
    `;
  });
}

// 3. GYM MEMBERSHIP CALCULATOR LOGIC
function calculateMembershipPrice() {
  const basePrice = parseFloat(document.getElementById("calc-package").value);
  const couponInput = document
    .getElementById("calc-coupon")
    .value.trim()
    .toUpperCase();
  const finalPriceSpan = document.getElementById("calc-final-total");
  const msg = document.getElementById("coupon-message");

  let finalPrice = basePrice;

  if (couponInput === "IRON20") {
    finalPrice = basePrice * 0.8; // 20% discount apply kiya
    msg.style.display = "block";
  } else {
    msg.style.display = "none";
  }

  finalPriceSpan.innerText = finalPrice.toFixed(0);
}
