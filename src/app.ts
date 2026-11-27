import express from "express";

const app = express();
const PORT = 5000;
app.get("/", async (req, res) => {
  res.json({ message: "This is a root" });
});

app.listen(PORT, () => {
  console.log(`server is runnig on ${PORT}`);
});
