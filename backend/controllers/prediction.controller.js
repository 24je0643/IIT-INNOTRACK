import { Prediction } from '../models/prediction.model.js';

export const savePrediction = async (req, res) => {
    try {
        const { parameters, result, config } = req.body;
        const prediction = new Prediction({
            userId: req.userId,
            parameters,
            result,
            config
        });
        await prediction.save();
        res.status(201).json({ success: true, prediction });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getUserPredictions = async (req, res) => {
    try {
        const predictions = await Prediction.find({ userId: req.userId })
            .sort({ createdAt: -1 });
        res.status(200).json({ success: true, predictions });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
export const clearPredictions = async (req, res) => {
    try {
        await Prediction.deleteMany({ userId: req.userId });
        res.status(200).json({ 
            success: true, 
            message: 'All predictions cleared successfully' 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Error clearing predictions' 
        });
    }
};