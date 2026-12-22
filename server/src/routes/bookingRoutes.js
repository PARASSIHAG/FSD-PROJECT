import { Router } from "express";
import {
  createBooking,
  getBookings,
  updateBookingStatus,
  cancelBooking,
} from "../controllers/bookingController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);

router.post("/", createBooking);
router.get("/", getBookings);
router.patch("/:id/status", adminOnly, updateBookingStatus);
router.patch("/:id/cancel", cancelBooking);

export default router;
