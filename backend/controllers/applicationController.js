const { sendApprovalMessage } = require("../config/telegramBot");

const applications = {};
let otpStore = {};

// EXPORT for server.js
exports.applications = applications;

// APPLY
exports.apply = async (req, res) => {
  try {
    const { name, idNumber, amount, phone } = req.body;

    const id = Date.now().toString();

    applications[id] = {
      name,
      idNumber,
      amount,
      phone,
      status: "pending"
    };

    const message = `
📥 Loan Application

👤 ${name}
🆔 ${idNumber}
💰 ${amount}
📱 ${phone}
    `;

    await sendApprovalMessage(message, id);

    res.json({ status: "pending", id });

  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error" });
  }
};

// CHECK STATUS
exports.checkStatus = (req, res) => {
  const { id } = req.params;

  const app = applications[id];

  if (!app) return res.json({ status: "not_found" });

  // If approved → generate OTP
  if (app.status === "approved" && !otpStore[id]) {
    otpStore[id] = "123456"; // demo OTP
  }

  res.json({ status: app.status });
};

// VERIFY OTP
exports.verifyOtp = (req, res) => {
  const { otp, id } = req.body;

  if (otpStore[id] === otp) {
    res.json({ status: "correct" });
  } else {
    res.json({ status: "wrong" });
  }
};