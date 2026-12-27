import React, { useState } from "react";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import { Loader, LogOut, History } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PredictionPage = () => {
  const navigate = useNavigate();
  const { logout } = useAuthStore();
  const [formData, setFormData] = useState({
    trackType: "existing",
    model: "micropile",
    predictType: "settlement",
    soilType: "clay",
  });

  const handleChange = (e) => {
    // Only update if not selecting a disabled option
    if (!e.target.options[e.target.selectedIndex].disabled) {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/parameters?${new URLSearchParams(formData).toString()}`);
  };

  const formFields = [
    {
      name: "trackType",
      label: "Railway Track Type",
      options: [
        { value: "existing", label: "Existing" },
        { value: "new", label: "New (Coming Soon)", disabled: true },
      ],
    },
    {
      name: "model",
      label: "Model Type",
      options: [
        { value: "micropile", label: "Micropile" },
        { value: "soilnail", label: "Soil Nail (Coming Soon)", disabled: true },
        { value: "geogrid", label: "Geogrid (Coming Soon)", disabled: true },
        { value: "geocell", label: "Geocell (Coming Soon)", disabled: true },
        {
          value: "composite",
          label: "Composite (Coming Soon)",
          disabled: true,
        },
        { value: "auto", label: "Auto (Coming Soon)", disabled: true },
      ],
    },
    {
      name: "predictType",
      label: "Prediction Type",
      options: [
        { value: "settlement", label: "Settlement" },
        { value: "stress", label: "Stress" },
      ],
    },
    {
      name: "soilType",
      label: "Soil Type",
      options: [
        { value: "clay", label: "Clay" },
        { value: "silt", label: "Silt" },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-md w-full bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden"
    >
      <div className="p-8">
        {/* Update the top buttons section */}
        <div className="flex justify-between mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/history")}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white"
          >
            <History size={18} />
            <span>History</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </motion.button>
        </div>

        <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text">
          Prediction Configuration
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            {formFields.map((field) => (
              <div key={field.name}>
                <label className="text-white font-medium block mb-2">
                  {field.label}
                </label>
                <select
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white border border-gray-600 focus:border-green-500 focus:outline-none"
                >
                  {field.options.map((option) => (
                    <option
                      key={option.value}
                      value={option.value}
                      disabled={option.disabled}
                      className={option.disabled ? "text-gray-500" : ""}
                    >
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-3 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none"
          >
            Continue
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
};

export default PredictionPage;
