import Booking from "../models/Booking.js";
import Resource from "../models/Resource.js";

export const createBooking = async (req, res, next) => {
  try {
    const { resourceId, startTime, endTime, purpose } = req.body;
    if (!resourceId || !startTime || !endTime || !purpose) {
      return res
        .status(400)
        .json({ message: "resourceId, startTime, endTime, and purpose are required" });
    }

    const start = new Date(startTime);
    const end = new Date(endTime);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) {
      return res.status(400).json({ message: "endTime must be after startTime" });
    }

    const resource = await Resource.findById(resourceId);
    if (!resource || !resource.isAvailable) {
      return res.status(404).json({ message: "Resource not available" });
    }

    const conflict = await Booking.findOne({
      resource: resourceId,
      status: { $in: ["pending", "approved"] },
      startTime: { $lt: end },
      endTime: { $gt: start },
    });
    if (conflict) {
      return res.status(409).json({ message: "Time slot already requested or booked" });
    }

    const booking = await Booking.create({
      resource: resourceId,
      bookedBy: req.user._id,
      startTime: start,
      endTime: end,
      purpose,
    });

    res.status(201).json(booking);
  } catch (err) {
    next(err);
  }
};

export const getBookings = async (req, res, next) => {
  try {
    const filter = req.user.role === "admin" ? {} : { bookedBy: req.user._id };
    const bookings = await Booking.find(filter)
      .populate("resource", "name type location")
      .populate("bookedBy", "name email")
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    next(err);
  }
};

export const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Status must be approved or rejected" });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json(booking);
  } catch (err) {
    next(err);
  }
};

export const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const isOwner = booking.bookedBy.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not allowed to cancel this booking" });
    }

    booking.status = "cancelled";
    await booking.save();
    res.json(booking);
  } catch (err) {
    next(err);
  }
};
