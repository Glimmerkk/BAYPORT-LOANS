const axios = require("axios");

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

const sendApprovalMessage = async (text, id) => {
  try {
    await axios.post(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      chat_id: CHAT_ID,
      text,
      reply_markup: {
        inline_keyboard: [
          [
            { text: "✅ APPROVE", callback_data: `approve_${id}` },
            { text: "❌ REJECT", callback_data: `reject_${id}` }
          ]
        ]
      }
    });
  } catch (error) {
    console.error("Telegram error:", error.message);
  }
};

module.exports = { sendApprovalMessage };