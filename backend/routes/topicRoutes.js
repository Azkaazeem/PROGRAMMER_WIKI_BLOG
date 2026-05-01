import express from "express";
import { getAllTopics, getTopicById } from "../controllers/topicController.js";

const router = express.Router();

router.get("/", getAllTopics);
router.get("/:id", getTopicById);

export default router;
