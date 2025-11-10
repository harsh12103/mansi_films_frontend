import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";

export default function BookForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    venue: "",
    package: "",
    message: "",
  });

  const [status, setStatus] = useState({ show: false, success: false, message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("https://mansi-films-backend.onrender.com/api/bookings", {

        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, packageName: form.package }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus({ show: true, success: true, message: "Booking saved successfully!" });
        setForm({
          name: "",
          phone: "",
          date: "",
          time: "",
          venue: "",
          package: "",
          message: "",
        });
      } else {
        setStatus({ show: true, success: false, message: "Error saving booking!" });
      }
    } catch (err) {
      setStatus({ show: true, success: false, message: "Server error. Please try again." });
    }
  };

  return (
    <section className="bg-gradient-to-b from-black via-gray-900 to-black text-white py-24 px-6 relative">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold mb-8 tracking-tight"
        >
          Book Your Event
        </motion.h2>

        <p className="text-gray-400 mb-12">
          Fill out the details below, and our team will reach out within 24 hours.
        </p>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-6 text-left"
        >
          <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Your Full Name" required
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
          />
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" required
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
          />
          <input type="date" name="date" value={form.date} onChange={handleChange} required
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
          />
          <input type="time" name="time" value={form.time} onChange={handleChange} required
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
          />
          <input type="text" name="venue" value={form.venue} onChange={handleChange} placeholder="Venue / Location" required
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
          />
          <select name="package" value={form.package} onChange={handleChange} required
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
          >
            <option value="">Select Package</option>
            <option value="Classic">Classic</option>
            <option value="Cinematic">Cinematic</option>
            <option value="Luxury">Luxury</option>
          </select>
          <textarea name="message" value={form.message} onChange={handleChange} placeholder="Additional details or requests" rows="3"
            className="w-full px-4 py-3 rounded-md bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
          ></textarea>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="mt-4 w-full py-3 rounded-full bg-purple-600 hover:bg-purple-700 text-white font-semibold shadow-lg transition-all duration-300"
          >
            Submit Booking
          </motion.button>
        </motion.form>
      </div>

      {/* ✅ Animated Modal Popup */}
      <AnimatePresence>
        {status.show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
            onClick={() => setStatus({ ...status, show: false })}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-gray-900 border border-gray-700 rounded-2xl p-8 max-w-md w-[90%] text-center shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              {status.success ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 150 }}
                  className="text-green-400 text-6xl mb-4"
                >
                  ✅
                </motion.div>
              ) : (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 150 }}
                  className="text-red-400 text-6xl mb-4"
                >
                  ❌
                </motion.div>
              )}
              <h3 className="text-2xl font-bold mb-2">{status.message}</h3>
              <button
                onClick={() => setStatus({ ...status, show: false })}
                className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-semibold transition-all"
              >
                OK
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
