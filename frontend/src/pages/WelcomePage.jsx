import React, { useState, useEffect } from "react";
import { motion, useScroll, useInView, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  ChevronRight, Shield, Database, Award, Globe, BookOpen, 
  Users, Clock, Mail, Phone, Building, AlertTriangle, 
  CheckCircle2, HelpCircle, ArrowRight, Sparkles
} from "lucide-react";

const WelcomePage = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const Section = ({ children, className = "" }) => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className={`py-16 ${className}`}
      >
        {children}
      </motion.div>
    );
  };

  const features = [
    {
      icon: <Database className="w-6 h-6 text-green-400" />,
      title: "Micropiles",
      desc: "Precision-engineered foundation solutions for critical railway infrastructure",
    },
    {
      icon: <Globe className="w-6 h-6 text-green-400" />,
      title: "Geocells",
      desc: "Advanced soil confinement systems for enhanced track stability",
    },
    {
      icon: <Shield className="w-6 h-6 text-green-400" />,
      title: "Geogrids",
      desc: "High-tensile reinforcement technology for subgrade improvement",
    },
    {
      icon: <BookOpen className="w-6 h-6 text-green-400" />,
      title: "Composite Piles",
      desc: "Innovative hybrid materials for superior durability and performance",
    },
    {
      icon: <Users className="w-6 h-6 text-green-400" />,
      title: "Soil Nails",
      desc: "Cutting-edge slope stabilization for embankments and cuttings",
    },
  ];

  const faqs = [
    {
      q: "What is the purpose of this website?",
      a: "This platform provides approximate solutions for various geotechnical retrofitting techniques using machine learning models based on experimental and simulation data."
    },
    {
      q: "How accurate are the predictions?",
      a: "Our Random Forest Regression model provides reliable estimations, but results should be used as a reference, with professional validation required for real-world applications."
    },
    {
      q: "Which retrofitting techniques are supported?",
      a: "Currently, we support micropiles, soil nails, geogrids, geocells, and composite piles."
    },
    {
      q: "Can I use this tool for any soil type?",
      a: "Our model works for specific soil types such as silt and clay, based on the data used in training."
    },
    {
      q: "Is this platform free to use?",
      a: "Yes, it is freely accessible for engineers, researchers, and students."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-green-900 to-emerald-900 text-white relative">
      {/* Fixed Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-gray-900/95 backdrop-blur-sm shadow-lg" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
           
            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text">
              IITINNOTRACK
            </h1>
          </motion.div>
          <div className="flex gap-4">
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "#059669" }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg font-semibold flex items-center gap-2 group"
              >
                Login
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "#374151" }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gray-700 rounded-lg font-semibold hover:bg-gray-600 flex items-center gap-2 group"
              >
                Sign Up
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <Section className="min-h-screen flex items-center justify-center pt-20">
        <div className="max-w-6xl mx-auto px-4 text-center relative">
          {/* <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="absolute -top-20 left-1/2 transform -translate-x-1/2 w-32 h-32"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur-2xl opacity-20 animate-pulse" />
            <Sparkles className="w-full h-full text-green-400 animate-pulse" />
          </motion.div> */}
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text leading-tight font-serif  "
          >
            Engineering Solutions Platform
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-serif"
          >
            Welcome to our engineering solutions platform! We provide quick and reliable estimations for various geotechnical retrofitting techniques, powered by advanced machine learning models.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex justify-center gap-6"
          >
            <Link to="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg font-semibold text-lg shadow-xl hover:shadow-green-500/20 flex items-center gap-2 group"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </Section>

      {/* About Section */}
      <Section className="bg-gray-800/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 backdrop-blur-3xl" />
        <div className="max-w-6xl mx-auto px-4 relative">
          <motion.h2 
            className="text-5xl font-bold mb-8 bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            About Us
          </motion.h2>
          <motion.p 
            className="text-gray-300 text-xl leading-relaxed"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            We are a team from the Indian Institute of Technology (Indian School of Mines), Dhanbad, Civil Engineering Department. Our mission is to assist engineers, researchers, and students in obtaining approximate solutions for retrofitting techniques in geotechnical engineering. By leveraging data-driven models, we bridge the gap between theoretical research and practical application, enabling efficient decision-making for infrastructure stability.
          </motion.p>
        </div>
      </Section>

      {/* How It Works */}
      <Section>
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 
            className="text-5xl font-bold mb-12 bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            How It Works
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((step) => (
              <motion.div
                key={step}
                whileHover={{ scale: 1.05, backgroundColor: "rgba(31, 41, 55, 0.8)" }}
                className="bg-gray-800/50 p-8 rounded-xl backdrop-blur-sm border border-gray-700/50 shadow-xl group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: step * 0.1 }}
              >
                <div className="text-4xl font-bold text-green-400 mb-4 group-hover:scale-110 transition-transform">
                  {step}
                </div>
                <p className="text-gray-300 text-lg ">
                  {step === 1 && "Select the retrofitting technique"}
                  {step === 2 && "Input relevant parameters"}
                  {step === 3 && "Submit for instant processing"}
                  {step === 4 && "View predicted results"}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Features */}
      <Section className="bg-gray-800/50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 
            className="text-5xl font-bold mb-12 bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Reinforcements 
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(31, 41, 55, 0.8)",
                }}
                className="bg-gray-700/50 p-8 rounded-xl backdrop-blur-sm border border-gray-600/50 shadow-xl group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                {/* <div className="text-green-400 group-hover:scale-110 transition-transform mb-6">
                  {feature.icon}
                </div> */}
                <h3 className="text-2xl font-bold text-green-400 mb-4">{feature.title}</h3>
                <p className="text-gray-300 text-lg">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section>
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 
            className="text-5xl font-bold mb-12 bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Contact Information
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <Mail />, title: "Email", value: "mathewjavadala@gmail.com" },
              { icon: <Phone />, title: "Phone", value: "+91 9390080512" },
              { icon: <Building />, title: "Institution", value: "IIT (ISM) Dhanbad" }
            ].map((contact, index) => (
              <motion.div
                key={index}
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(31, 41, 55, 0.8)",
                }}
                className="flex items-center gap-6 bg-gray-800/50 p-8 rounded-xl backdrop-blur-sm border border-gray-700/50 shadow-xl group"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="text-green-400 group-hover:scale-110 transition-transform">
                  {contact.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{contact.title}</h3>
                  <p className="text-gray-300">{contact.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-gray-800/50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.h2 
            className="text-5xl font-bold mb-12 bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions
          </motion.h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                whileHover={{ 
                  scale: 1.01,
                  backgroundColor: "rgba(31, 41, 55, 0.8)",
                }}
                className="bg-gray-700/50 p-8 rounded-xl backdrop-blur-sm border border-gray-600/50 shadow-xl"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex gap-6">
                  <HelpCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                  <div>
                    <h3 className="text-xl font-semibold mb-3">{faq.q}</h3>
                    <p className="text-gray-300 text-lg">{faq.a}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-gray-900/80 py-12 backdrop-blur-sm border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Sparkles className="w-12 h-12 text-green-400 mx-auto mb-6" />
            <p className="text-gray-400 text-lg">
              © {new Date().getFullYear()} IIT (ISM) Dhanbad - Department of Civil Engineering
            </p>
            <p className="text-gray-500 mt-2">
              Developed under the Ministry of Railways, Government of India research initiative.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default WelcomePage;
