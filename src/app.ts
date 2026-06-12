import express from "express";
import dotenv from "dotenv";
import paymentRoute from "./routes/payment.route";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/payment", paymentRoute);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `Server running on http://localhost:${PORT}`
  );
});