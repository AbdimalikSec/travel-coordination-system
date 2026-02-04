import User from "../models/User.js";

export async function listUsers(req, res) {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json(users);
}

export async function updateUserRole(req, res) {
  const updated = await User.findByIdAndUpdate(
    req.params.id,
    { role: req.body.role },
    { new: true }
  ).select("-password");

  if (!updated) return res.status(404).json({ message: "User not found" });
  res.json(updated);
}

export async function deleteUser(req, res) {
  const deleted = await User.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: "User not found" });
  res.json({ message: "Deleted" });
}
