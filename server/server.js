import express from "express";
import path from "path";

const app = express();
const PORT = 8000;

app.use("/", express.static(path.join(__dirname, "/public")));
app.all("*", (req, res) => {
  res.status(404);
  if (req.accepts("html")) {
    res.sendFile(path.join(__dirname, "views", "404.html"));
  } else if (req.accepts("json")) {
    res.json({ message: "404 not found" });
  } else {
    res.type("txt").send("404 not found");
  }
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
