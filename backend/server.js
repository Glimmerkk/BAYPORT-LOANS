require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const routes = require("./routes/applicationRoutes");
app.use("/api", routes);

// Telegram webhook (for approve/reject)
const { applications } = require("./controllers/applicationController");

app.post("/telegram-webhook", (req, res) => {
  const data = req.body;

  if (data.callback_query) {
    const action = data.callback_query.data;
    const [type, id] = action.split("_");

    if (applications[id]) {
      applications[id].status =
        type === "approve" ? "approved" : "rejected";
    }
  }

  res.sendStatus(200);
});

app.get("/", (req, res) => {
  res.send("Backend running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});