import User from "../models/User.js";
import Destination from "../models/Destination.js";
import Trip from "../models/Trip.js";
import TripParticipant from "../models/TripParticipant.js";

export async function stats(req, res) {
  const totalUsers = await User.countDocuments();
  const totalDestinations = await Destination.countDocuments();
  const totalTrips = await Trip.countDocuments();

  // trips today
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);

  const tripsToday = await Trip.countDocuments({ date: { $gte: start, $lte: end } });

  // Most popular destinations (by participants count)
  const popular = await TripParticipant.aggregate([
    {
      $lookup: {
        from: "trips",
        localField: "tripId",
        foreignField: "_id",
        as: "trip"
      }
    },
    { $unwind: "$trip" },
    {
      $group: {
        _id: "$trip.destinationId",
        participants: { $sum: 1 }
      }
    },
    { $sort: { participants: -1 } },
    { $limit: 6 },
    {
      $lookup: {
        from: "destinations",
        localField: "_id",
        foreignField: "_id",
        as: "destination"
      }
    },
    { $unwind: "$destination" },
    {
      $project: {
        _id: 0,
        destinationName: "$destination.name",
        participants: 1
      }
    }
  ]);

  // Trips per day (last 7 days)
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setHours(0, 0, 0, 0);
    days.push(d);
  }
  const dayLabels = days.map(d => d.toISOString().slice(0, 10));

  const perDayAgg = await Trip.aggregate([
    {
      $addFields: {
        day: { $dateToString: { format: "%Y-%m-%d", date: "$date" } }
      }
    },
    { $match: { day: { $in: dayLabels } } },
    { $group: { _id: "$day", count: { $sum: 1 } } }
  ]);

  const perDayMap = Object.fromEntries(perDayAgg.map(x => [x._id, x.count]));
  const tripsPerDay = dayLabels.map(l => perDayMap[l] || 0);

  res.json({
    cards: { totalUsers, totalDestinations, totalTrips, tripsToday },
    charts: { popular, dayLabels, tripsPerDay }
  });
}
