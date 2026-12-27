import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, Loader, Download } from "lucide-react";
import { usePredictionStore } from "../store/PredictionStore";
import toast from "react-hot-toast";

const HistoryPage = () => {
  const navigate = useNavigate();
  const { predictions, fetchPredictions, clearPredictions, isLoading } =
    usePredictionStore();

  useEffect(() => {
    fetchPredictions();
  }, [fetchPredictions]);

  const handleBack = () => {
    navigate("/predict");
  };

  const handleClearAll = async () => {
    try {
      await clearPredictions();
      toast.success("History cleared successfully");
    } catch (error) {
      toast.error("Failed to clear history");
    }
  };

  const handleDownload = () => {
    try {
      // Create CSV headers
      const headers = [
        "Date and Time",
        "Pile Spacing (m)",
        "Pile Diameter (m)",
        "Pile Length (m)",
        "Pile Angle 1 (°)",
        "Pile Angle 2 (°)",
        "Result",
        "Unit",
        "Model",
        "Soil Type",
        "Track Type",
      ].join(",");

      // Create CSV rows
      const rows = predictions.map((pred) => {
        // Format date to avoid comma separation
        const dateObj = new Date(pred.createdAt);
        const formattedDate = `"${dateObj.toLocaleDateString()} ${dateObj.toLocaleTimeString()}"`;

        const params = pred.parameters || {};
        const result = pred.result?.predicted_value?.toFixed(2) || "N/A";
        const unit = pred.result?.predictType === "settlement" ? "mm" : "kPa";
        const config = pred.config || {};

        return [
          formattedDate, // Wrapped in quotes to keep date and time together
          params.pile_spacing || "0",
          params.pile_diameter || "0",
          params.pile_length || "0",
          params.pile_angle1 || "0",
          params.pile_angle2 || "0",
          result,
          unit,
          config.model || "N/A",
          config.soilType || "N/A",
          config.trackType || "N/A",
        ].join(",");
      });

      // Combine headers and rows
      const csvContent = [headers, ...rows].join("\n");

      // Create and trigger download
      const blob = new Blob([csvContent], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.setAttribute("hidden", "");
      a.setAttribute("href", url);
      a.setAttribute("download", "prediction_history.csv");
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      toast.success("History downloaded successfully");
    } catch (error) {
      toast.error("Failed to download history");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden"
    >
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBack}
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white"
            >
              <ArrowLeft size={18} />
              <span>Back</span>
            </motion.button>
            {predictions.length > 0 && (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleClearAll}
                  className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white"
                >
                  <Trash2 size={18} />
                  <span>Clear All</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white"
                >
                  <Download size={18} />
                  <span>Download CSV</span>
                </motion.button>
              </>
            )}
          </div>
          <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text">
            Prediction History
          </h2>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader className="w-8 h-8 animate-spin text-green-500" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-white">
              <thead className="bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left">Date</th>
                  <th className="px-6 py-3 text-left">Parameters</th>
                  <th className="px-6 py-3 text-left">Result</th>
                  <th className="px-6 py-3 text-left">Configuration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {predictions.map((pred) => (
                  <tr key={pred._id} className="hover:bg-gray-700/50">
                    <td className="px-6 py-4">
                      {new Date(pred.createdAt).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      {Object.entries(pred.parameters || {}).map(
                        ([key, value]) => (
                          <div key={key}>
                            {key}: {value}
                          </div>
                        )
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {pred.result?.predicted_value
                        ? `${pred.result.predicted_value.toFixed(2)} ${
                            pred.result.predictType === "settlement"
                              ? "mm"
                              : "kPa"
                          }`
                        : "N/A"}
                    </td>
                    <td className="px-6 py-4">
                      <div>Model: {pred.config?.model || "N/A"}</div>
                      <div>Soil Type: {pred.config?.soilType || "N/A"}</div>
                      <div>Track Type: {pred.config?.trackType || "N/A"}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default HistoryPage;
