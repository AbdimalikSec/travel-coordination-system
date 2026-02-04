import Trip from "../models/Trip.js";
import TripParticipant from "../models/TripParticipant.js";

export async function createTrip(req, res) {
  const { destinationId, date } = req.body;

  const trip = await Trip.create({
    destinationId,
    date: new Date(date),
    createdBy: req.user._id
  });

  // ✅ creator auto-joins ONLY if NOT admin
  if (req.user.role !== "admin") {
    await TripParticipant.create({ tripId: trip._id, userId: req.user._id });
  }

  res.status(201).json(trip);
}

export async function listTrips(req, res) {
  const trips = await Trip.find()
    .populate("destinationId")
    .populate("createdBy", "name role") // ✅ no email
    .sort({ createdAt: -1 });

  res.json(trips);
}

export async function getTrip(req, res) {
  const trip = await Trip.findById(req.params.id)
    .populate("destinationId")
    .populate("createdBy", "name role"); // ✅ no email

  if (!trip) return res.status(404).json({ message: "Trip not found" });

  const participantsRaw = await TripParticipant.find({ tripId: trip._id })
    .populate("userId", "name phone role"); // ✅ phone included

  const participants = participantsRaw.filter(
    p => p?.userId && p.userId.role !== "admin"
  );

  res.json({ trip, participants });
}

export async function joinTrip(req, res) {
  const tripId = req.params.id;

  const trip = await Trip.findById(tripId);
  if (!trip) return res.status(404).json({ message: "Trip not found" });

  if (req.user.role === "admin") {
    return res.status(403).json({ message: "Admins cannot join trips" });
  }

  try {
    const participant = await TripParticipant.create({ tripId, userId: req.user._id });
    res.status(201).json(participant);
  } catch (e) {
    return res.status(409).json({ message: "Already joined" });
  }
}

export async function leaveTrip(req, res) {
  const tripId = req.params.id;
  await TripParticipant.findOneAndDelete({ tripId, userId: req.user._id });
  res.json({ message: "Left trip" });
}

export async function deleteTrip(req, res) {
  const tripId = req.params.id;

  const trip = await Trip.findById(tripId);
  if (!trip) return res.status(404).json({ message: "Trip not found" });

  const isOwner = String(trip.createdBy) === String(req.user._id);
  if (!isOwner && req.user.role !== "admin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  await TripParticipant.deleteMany({ tripId });
  await Trip.findByIdAndDelete(tripId);

  res.json({ message: "Trip deleted" });
}
