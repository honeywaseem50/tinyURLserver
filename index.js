 
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { ConnectMongoDb } from "./Utils/mongodb.js";
import URLRoute from "./Routes/urls.js";
import { verifyJWT, signJWT } from "./Utils/jwt.js";
import UserRoute from "./Routes/user.js";
import { connectRedis } from "./Utils/redis.js";

import dns from "node:dns/promises";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

connectRedis();

const app = express();

app.use(cors());
app.use(express.json());

ConnectMongoDb();

app.use("/", URLRoute);
app.use("/user", UserRoute);

app.listen(5050, () => {
  console.log("I am working on PORT 5050");
});

// JWT Testing

const token = signJWT({
  name: "Ali",
  id: "1234"
});

console.log("Generated Token:", token);

console.log("Verified Token:", verifyJWT(token));
