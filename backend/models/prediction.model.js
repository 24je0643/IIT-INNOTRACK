import mongoose from "mongoose";

const predictionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    parameters: {
        pile_spacing: Number,
        pile_diameter: Number,
        pile_length: Number,
        pile_angle1: Number,
        pile_angle2: Number
    },
    result: {
        predicted_value: Number,
        predictType: String
    },
    config: {
        model: String,
        soilType: String,
        trackType: String
    }
}, { timestamps: true });

export const Prediction = mongoose.model('Prediction', predictionSchema);