import { Router } from "express";
import {
  getEvents,
  getEventById,
  createEvent,
  toggleRsvp,
  deleteEvent,
} from "../controllers/eventController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/", getEvents);
router.get("/:id", getEventById);
router.post("/", protect, createEvent);
router.post("/:id/rsvp", protect, toggleRsvp);
router.delete("/:id", protect, deleteEvent);

export default router;
