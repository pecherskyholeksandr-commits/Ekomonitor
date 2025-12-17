import mongoose from "mongoose";

const WaterQualitySchema = new mongoose.Schema({
    station: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Station",
        required: true
    },

    ph: Number,
    temperature: Number,
    turbidity: Number,
    dissolved_oxygen: Number,

    measured_at: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
});

export default mongoose.models.WaterQuality
    || mongoose.model("WaterQuality", WaterQualitySchema);