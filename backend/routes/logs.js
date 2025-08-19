import express from "express";
import { createLog, getLogs, getUsage } from "../controllers/logController.js";

const router = express.Router({ mergeParams: true });


router.post("/:id/logs", createLog);
router.get("/:id/logs", getLogs);

router.get("/:id/usage", getUsage);

export default router;
