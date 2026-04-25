import { Router } from "express";
import { buildRecommendation } from "../services/recommendation.js";

const router = Router();

router.post("/", (req, res) => {
  const result = buildRecommendation(req.body);
  res.json(result);
});

export default router;
