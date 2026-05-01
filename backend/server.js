import express from "express";
import cors from "cors";
import topicRoutes from "./routes/topicRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Programming Topics API",
    endpoints: ["/api/topics", "/api/topics/:id"]
  });
});

app.use("/api/topics", topicRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Backend API running on http://localhost:${PORT}`);
});
