import Event from "../models/Event.js";

export const getEvents = async (req, res, next) => {
  try {
    const events = await Event.find()
      .populate("organizer", "name email")
      .sort({ eventDate: 1 });
    res.json(events);
  } catch (err) {
    next(err);
  }
};

export const getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("organizer", "name email")
      .populate("attendees", "name email");
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }
    res.json(event);
  } catch (err) {
    next(err);
  }
};

export const createEvent = async (req, res, next) => {
  try {
    const { title, description, venue, eventDate, capacity } = req.body;
    if (!title || !description || !venue || !eventDate) {
      return res
        .status(400)
        .json({ message: "title, description, venue, and eventDate are required" });
    }

    const event = await Event.create({
      title,
      description,
      venue,
      eventDate,
      capacity,
      organizer: req.user._id,
    });
    res.status(201).json(event);
  } catch (err) {
    next(err);
  }
};

export const toggleRsvp = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const userId = req.user._id.toString();
    const index = event.attendees.findIndex((id) => id.toString() === userId);

    if (index > -1) {
      event.attendees.splice(index, 1);
    } else {
      if (event.attendees.length >= event.capacity) {
        return res.status(409).json({ message: "Event is already at full capacity" });
      }
      event.attendees.push(req.user._id);
    }

    await event.save();
    res.json({
      eventId: event._id,
      attendeeCount: event.attendees.length,
      rsvped: index === -1,
    });
  } catch (err) {
    next(err);
  }
};

export const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    const isOrganizer = event.organizer.toString() === req.user._id.toString();
    if (!isOrganizer && req.user.role !== "admin") {
      return res.status(403).json({ message: "Not allowed to delete this event" });
    }

    await event.deleteOne();
    res.json({ message: "Event deleted" });
  } catch (err) {
    next(err);
  }
};
