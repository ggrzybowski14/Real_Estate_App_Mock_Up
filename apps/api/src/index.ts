import express from "express";
import cors from "cors";
import { apiRouter } from "./routes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", apiRouter);

const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on http://localhost:${port}`);
});
