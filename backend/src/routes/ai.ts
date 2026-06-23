import express from "express";
import { getRecommendation } from "../controllers/aiController";

const router = express.Router();
router.post("/recommend", getRecommendation);

export default router;
