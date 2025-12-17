import mongoose from 'mongoose';

const MeasurementSchema = new mongoose.Schema({
    // Посилання на станцію
    station: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Station',
        required: true,
        index: true
    },

    // Тип вимірювання
    parameter: {
        type: String,
        enum: ['PM2.5', 'PM10', 'Temperature', 'Humidity', 'Pressure', 'AQI', 'NO2', 'SO2', 'CO', 'O3'],
        required: true
    },

    // Значення показника
    value: {
        type: Number,
        required: true
    },

    // Одиниці виміру
    unit: {
        type: String,
        default: 'µg/m³'
    },

    // Час вимірювання
    measured_at: {
        type: Date,
        required: true,
        index: true
    },

    // Джерело даних
    source: {
        type: String,
        default: 'SaveEcoBot'
    }
}, {
    timestamps: true
});

// Індекс для швидкого пошуку останніх вимірювань
MeasurementSchema.index({ station: 1, measured_at: -1 });

export default mongoose.model('Measurement', MeasurementSchema);