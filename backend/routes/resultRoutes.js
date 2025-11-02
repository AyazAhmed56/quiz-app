import express from "express";
import authMiddleware from "../middlware/auth.js";
import { createResult, listResults } from "../controllers/resultController.js";

const resultRouter = express.Router();

resultRouter.post("/", authMiddleware, createResult);
resultRouter.get("/", authMiddleware, listResults);

export default resultRouter;
