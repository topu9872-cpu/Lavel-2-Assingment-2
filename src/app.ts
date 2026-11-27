import express from "express";
import cors from 'cors'
const app = express();
app.use(cors({origin:['http://localhost:3000']}))
app.use(express.json())
app.get("/", async (req, res) => {
  res.json({ message: "This is a root point" });
});


export default app