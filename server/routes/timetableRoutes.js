import express from "express";
import { getTimetable } from "../controllers/timetableController.js";

const router = express.Router();

router.get("/", getTimetable);

export default router;
