import { create } from "zustand";
import axios from "axios";

const API_URL = import.meta.env.MODE === "development" ? "http://localhost:5000/api/predictions" : "/api/predictions";

export const usePredictionStore = create((set) => ({
    predictions: [],
    isLoading: false,
    error: null,

    savePrediction: async (predictionData) => {
        set({ isLoading: true });
        try {
            const response = await axios.post(`${API_URL}/save`, predictionData);
            set((state) => ({
                predictions: [response.data.prediction, ...state.predictions],
                isLoading: false
            }));
        } catch (error) {
            set({ error: error.response?.data?.message || "Error saving prediction", isLoading: false });
            throw error;
        }
    },

    fetchPredictions: async () => {
        set({ isLoading: true });
        try {
            const response = await axios.get(`${API_URL}/history`);
            set({ predictions: response.data.predictions, isLoading: false });
        } catch (error) {
            set({ error: error.response?.data?.message || "Error fetching predictions", isLoading: false });
            throw error;
        }
    },
    clearPredictions: async () => {
        set({ isLoading: true });
        try {
            await axios.delete(`${API_URL}/clear`);
            set({ predictions: [], isLoading: false });
        } catch (error) {
            set({ 
                error: error.response?.data?.message || "Error clearing predictions", 
                isLoading: false 
            });
            throw error;
        }
    }
}));