import express from "express";
import cors from "cors";
import { pqrsRoutes } from "./routes/pqrsRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.use("/pqrs", pqrsRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Hello, world"
  })
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});