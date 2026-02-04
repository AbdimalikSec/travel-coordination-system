import mongoose from "mongoose";

const tripParticipantSchema = new mongoose.Schema(
  {
    tripId: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

tripParticipantSchema.index({ tripId: 1, userId: 1 }, { unique: true });

export default mongoose.model("TripParticipant", tripParticipantSchema);
