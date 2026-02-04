import Destination from "../models/Destination.js";

export async function createDestination(req, res) {
  const dest = await Destination.create(req.body);
  res.status(201).json(dest);
}

export async function listDestinations(req, res) {
  const list = await Destination.find().sort({ createdAt: -1 });
  res.json(list);
}

export async function updateDestination(req, res) {
  const updated = await Destination.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: "Not found" });
  res.json(updated);
}

export async function deleteDestination(req, res) {
  const deleted = await Destination.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted" });
}
