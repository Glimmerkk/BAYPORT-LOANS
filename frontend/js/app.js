// 🔗 BACKEND URL
const API_URL = "http://localhost:5000";
// 👉 change to Render later


let applicationId = "";

// ================= STEP 1 =================
document.getElementById("step1Form").addEventListener("submit", function(e) {
  e.preventDefault();

  window.userData = {
    name: document.getElementById("name").value,
    idNumber: document.getElementById("idNumber").value,
    amount: document.getElementById("amount").value
  };

  document.getElementById("page1").style.display = "none";
  document.getElementById("telecelMessage").style.display = "block";
});


// ================= MESSAGE → STEP 2 =================
function goToStep2() {
  document.getElementById("telecelMessage").style.display = "none";
  document.getElementById("page2").style.display = "block";
}


// ================= STEP 2 (UPDATED) =================
document.getElementById("step2Form").addEventListener("submit", async function(e) {
  e.preventDefault();

  const phone = document.getElementById("phone").value;

  // ✅ TELECEL VALIDATION
  if (
    (!phone.startsWith("020") && !phone.startsWith("050")) ||
    phone.length !== 10
  ) {
    alert("Enter a valid Telecel number (020 or 050, 10 digits)");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/apply`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({...window.userData, phone})
    });

    const result = await response.json();
    applicationId = result.id;

    alert("Waiting for approval...");

    // 🔁 CHECK TELEGRAM APPROVAL
    const interval = setInterval(async () => {
      const res = await fetch(`${API_URL}/api/status/${applicationId}`);
      const data = await res.json();

      if (data.status === "approved") {
        clearInterval(interval);

        document.getElementById("page2").style.display = "none";
        document.getElementById("otpSection").style.display = "block";
      }

      if (data.status === "rejected") {
        clearInterval(interval);
        alert("Application rejected");
      }

    }, 3000);

  } catch (error) {
    console.error(error);
    alert("Error sending data");
  }
});


// ================= OTP =================
document.getElementById("otpForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const otp = document.getElementById("otp").value;

  try {
    const res = await fetch(`${API_URL}/api/verify-otp`, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ otp, id: applicationId })
    });

    const data = await res.json();

    if (data.status === "correct") {
      document.getElementById("successMessage").style.display = "block";
      document.getElementById("errorMessage").style.display = "none";
    } else {
      document.getElementById("errorMessage").style.display = "block";
      document.getElementById("successMessage").style.display = "none";
    }

  } catch (error) {
    console.error(error);
    alert("OTP verification failed");
  }
});