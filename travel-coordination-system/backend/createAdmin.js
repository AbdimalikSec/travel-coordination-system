import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./src/models/User.js";

async function createOrUpdateAdmin() {
  const email = process.argv[2];
  const password = process.argv[3];
  const name = process.argv[4] || "Admin";

  if (!process.env.MONGO_URI) {
    console.error("❌ MONGO_URI is missing in .env");
    process.exit(1);
  }

  if (!email || !password) {
    console.log("✅ Usage:");
    console.log("  node createAdmin.js <email> <password> [name]");
    console.log("Example:");
    console.log('  node createAdmin.js admin@test.com Admin123! "System Admin"');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ MongoDB connected");

  const normalizedEmail = email.toLowerCase().trim();
  const hash = await bcrypt.hash(password, 10);

  let user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    user = await User.create({
      name,
      email: normalizedEmail,
      password: hash,
      authProvider: "local",
      role: "admin"
    });

    console.log("✅ Admin created successfully:");
  } else {
    // Promote existing user and set/overwrite password so you can login locally
    user.name = user.name || name;
    user.role = "admin";
    user.password = hash;
    user.authProvider = "local";

    await user.save();

    console.log("✅ Existing user promoted to admin and password set:");
  }

  console.log({
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role
  });

  await mongoose.disconnect();
  console.log("✅ Done");
}

createOrUpdateAdmin().catch(async (err) => {
  console.error("❌ Error:", err.message || err);
  try { await mongoose.disconnect(); } catch (_) {}
  process.exit(1);
});
