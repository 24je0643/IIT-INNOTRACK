import React, { useState } from "react";
import { motion } from "framer-motion";
import { Loader } from "lucide-react";
import toast from "react-hot-toast";
import { usePredictionStore } from "../store/PredictionStore";
import { useNavigate } from "react-router-dom";
import ParameterVisualization from "../components/ParameterVisualization";

const ParameterInputPage = () => {
  const navigate = useNavigate();
  const { savePrediction } = usePredictionStore();
  const [parameters, setParameters] = useState({
    pile_spacing: "",
    pile_diameter: "",
    pile_length: "",
    pile_angle1: "",
    pile_angle2: "",
  });

  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const parameterLabels = {
    pile_spacing: { label: "Pile Diameter", unit: "mm" },
    pile_diameter: { label: "Pile Length", unit: "m" },
    pile_length: { label: "Pile Spacing", unit: "m" },
    pile_angle1: { label: "Pile Angle 1", unit: "°" },
    pile_angle2: { label: "Pile Angle 2", unit: "°" },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const searchParams = new URLSearchParams(window.location.search);
    const predictType = searchParams.get("predictType");
    const soilType = searchParams.get("soilType");
    const model = searchParams.get("model");
    const trackType = searchParams.get("trackType");
    const modelName = `${predictType}_${soilType}`;

    try {
      const response = await fetch(
        "https://flask-server-ckm9.onrender.com/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model_name: modelName,
            ...parameters,
          }),
        }
      );

      const data = await response.json();
      const resultData = { ...data, predictType };
      setResult(resultData);

      // Save prediction to database
      await savePrediction({
        parameters,
        result: resultData,
        config: {
          model,
          soilType,
          trackType,
          predictType,
        },
      });

      toast.success("Prediction successful!");
    } catch (error) {
      toast.error("Error making prediction");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex gap-8 items-start justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="p-8">
          <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text">
            Enter Parameters
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {Object.entries(parameters).map(([param, value]) => (
              <div key={param} className="relative">
                <label className="text-sm text-gray-300 mb-1 block">
                  {parameterLabels[param].label}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={value}
                    onChange={(e) =>
                      setParameters({ ...parameters, [param]: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-green-500 focus:ring-1 focus:ring-green-500 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    required
                    placeholder={`Enter ${parameterLabels[param].label}`}
                  />
                  <span className="absolute right-3 top-2.5 text-gray-400 text-sm">
                    {parameterLabels[param].unit}
                  </span>
                </div>
              </div>
            ))}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 transition duration-200 disabled:opacity-50"
            >
              {isLoading ? (
                <Loader className="w-6 h-6 animate-spin mx-auto" />
              ) : (
                "Submit"
              )}
            </motion.button>
          </form>

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-gray-700 rounded-lg border border-gray-600"
            >
              <h3 className="text-lg font-bold text-white mb-2">
                Prediction Result
              </h3>
              <div className="flex items-baseline justify-between">
                <p className="text-green-400 text-2xl font-bold">
                  {result.predicted_value.toFixed(2)}
                  <span className="text-gray-400 text-base ml-2">
                    {result.predictType === "settlement" ? "mm" : "kPa"}
                  </span>
                </p>
                <p className="text-gray-400">
                  {result.predictType === "settlement"
                    ? "Settlement"
                    : "Stress"}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Add visualization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-[600px] bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden"
      >
        <ParameterVisualization parameters={parameters} />
      </motion.div>
    </div>
  );
};

export default ParameterInputPage;
