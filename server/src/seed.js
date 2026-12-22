import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import Resource from "./models/Resource.js";
import Event from "./models/Event.js";

dotenv.config();

const seed = async () => {
  await connectDB();

  let admin = await User.findOne({ email: "admin@campus.edu" });
  if (!admin) {
    admin = await User.create({
      name: "Campus Admin",
      email: "admin@campus.edu",
      password: "ChangeMe123!",
      role: "admin",
    });
  }

  const existingResources = await Resource.countDocuments();
  if (existingResources === 0) {
    await Resource.insertMany([
      {
        name: "Seminar Hall A",
        type: "hall",
        location: "Academic Block 1, Floor 2",
        capacity: 120,
        description: "Projector, PA system, and lecture seating.",
        createdBy: admin._id,
      },
      {
        name: "AI & Robotics Lab",
        type: "lab",
        location: "Innovation Wing, Room 304",
        capacity: 40,
        description: "Workstations and prototyping kits.",
        createdBy: admin._id,
      },
      {
        name: "DSLR & Tripod Kit",
        type: "equipment",
        location: "Media Desk, Library",
        capacity: 1,
        description: "For student clubs covering campus events.",
        createdBy: admin._id,
      },
    ]);
  }

  const existingEvents = await Event.countDocuments();
  if (existingEvents === 0) {
    await Event.insertMany([
      {
        title: "Spring Club Fair",
        description: "Meet student societies, technical chapters, and sports teams.",
        venue: "Central Quadrangle",
        eventDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        capacity: 250,
        organizer: admin._id,
      },
      {
        title: "Open Campus Demo Day",
        description: "Student teams showcase hardware, research, and design projects.",
        venue: "Seminar Hall A",
        eventDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
        capacity: 120,
        organizer: admin._id,
      },
    ]);
  }

  console.log("Seed complete");
  await mongoose.connection.close();
};

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
