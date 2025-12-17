import mongoose from "mongoose";

const AirQualitySchema = new mongoose.Schema({
  station: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Station",
    required: true
  },

  pm25: Number,
  pm10: Number,
  no2: Number,
  so2: Number,
  co: Number,
  o3: Number,
  aqi: Number,

  measured_at: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

export default mongoose.models.AirQuality
  || mongoose.model("AirQuality", AirQualitySchema);