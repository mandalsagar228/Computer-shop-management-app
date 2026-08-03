import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import router from "./routes/root.js";
import { logger } from "./middleware/logger.js";
import errorHandler from "./middleware/erorHandler.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import corsOptions from "./config/corsOptions.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8000;
app.use(logger);

app.use(express.json());
app.use(cookieParser());
app.use(cors(corsOptions));
// Serve static files from the public folder
app.use("/", express.static(path.join(__dirname, "public")));
app.use("/", router);

// Handle 404 errors
app.use((req, res) => {
  res.status(404);

  if (req.accepts("html")) {
    res.sendFile(path.join(__dirname, "views", "404.html"));
  } else if (req.accepts("json")) {
    res.json({ message: "404 Not Found" });
  } else {
    res.type("text").send("404 Not Found");
  }
});
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
