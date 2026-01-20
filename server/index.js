import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("VelDurSen Backend Running");
});

app.get("/api/courses", (req, res) => {
  res.json([
    { title: "AI Prompt Engineering", duration: "6 Weeks" },
    { title: "Full Stack Development", duration: "12 Weeks" },
    { title: "IoT & PCB Design", duration: "8 Weeks" },
    { title: "Soft Skills & Communication", duration: "4 Weeks" }
  ]);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
