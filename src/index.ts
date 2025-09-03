import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routerApi from "./router/index";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use("/api", routerApi);

const start = async () => {
  try {
    app.listen(PORT, () => {
      console.log(`Server started on PORT = ${PORT}`);
      console.log(`CORS configured for: ${process.env.CLIENT_URL || "http://localhost:5173"}`);
    });
  } catch (e) {
    console.log(e);
  }
};

start();