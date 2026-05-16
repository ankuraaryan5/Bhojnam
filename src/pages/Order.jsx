import React, { useState } from "react";
import weeklyMenu from "../data/weeklyMenu.json";
import { motion, AnimatePresence } from "framer-motion";

function Order() {

  const [selectedMeal, setSelectedMeal] = useState(null);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Current Day
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long"
  });

  // Current Time
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  // Today's Menu
  const todaysMenu = weeklyMenu.find(
    (menu) => menu.day === today
  );

  // Meal timings
  const mealTimings = {
    breakfast: {
      serve: "8:00 AM",
      cutoff: 390
    },
    lunch: {
      serve: "1:30 PM",
      cutoff: 720
    },
    dinner: {
      serve: "8:30 PM",
      cutoff: 1140
    }
  };

  // Countdown + availability
  const getMealStatus = (mealType) => {
    const cutoff = mealTimings[mealType].cutoff;

    const remaining = cutoff - currentMinutes;

    if (remaining <= 0) {
      return {
        available: false,
        text: "Ordering Closed"
      };
    }

    const hours = Math.floor(remaining / 60);
    const minutes = remaining % 60;

    return {
      available: true,
      text: `${hours > 0 ? `${hours}h ` : ""}${minutes}m remaining to order`
    };
  };

  const handlePayment = async (mealData) => {

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY,
      amount: mealData.price * 100,
      currency: "INR",
      name: "Bhojanam",
      description: `${mealData.mealType} Order`,
      handler: async function (response) {
        const message = `🍱 *New Meal Order*
✅ Payment Successful
🍴 Meal: ${mealData.title}
📌 Type: ${mealData.mealType}
💰 Price: ₹${mealData.price}
🆔 Payment ID: ${response.razorpay_payment_id}
Please confirm the order.`;
        window.open(
          `https://wa.me/91${import.meta.env.VITE_WHATSAPP_NUM}?text=${encodeURIComponent(message)}`,
          "_blank"
        );
      },

      theme: {
        color: "#f97316"
      }
    };

    const razor = new window.Razorpay(options);

    razor.open();
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50 px-4 sm:px-6 lg:px-8 py-20">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <span className="text-orange-500 font-semibold tracking-[0.25em] uppercase text-sm">
            Today's Orders
          </span>

          <h1 className="mt-4 text-4xl sm:text-5xl font-bold text-gray-900">
            {today}'s Menu
          </h1>

          <p className="mt-4 text-gray-600 max-w-2xl">
            Orders are accepted only 90 minutes before meal serving time.
          </p>
        </motion.div>

        {/* Meals */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

          {todaysMenu &&
            Object.entries(todaysMenu.meals).map(
              ([mealType, meal], index) => {

                const mealStatus = getMealStatus(mealType);
                const available = mealStatus.available;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 }}
                    whileHover={{ y: -8 }}
                    className="relative"
                  >

                    {/* Closed Overlay */}
                    {!available && (
                      <div className="absolute inset-0 z-20 bg-black/35 backdrop-blur-[2px] rounded-3xl flex items-center justify-center">
                        <span className="bg-white text-red-500 px-5 py-2 rounded-full font-semibold shadow-lg">
                          Orders Closed
                        </span>
                      </div>
                    )}

                    {/* Card */}
                    <div
                      className={`overflow-hidden rounded-3xl border bg-white shadow-lg transition-all duration-300 h-full ${available
                        ? "hover:shadow-2xl"
                        : "opacity-80"
                        }`}
                    >

                      {/* Image */}
                      <div className="relative overflow-hidden">
                        <img
                          src={meal.image}
                          alt={meal.title}
                          className={`w-full h-64 object-cover transition-transform duration-700 ${available
                            ? "hover:scale-105"
                            : "grayscale-[40%]"
                            }`}
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

                        {/* Meal Type */}
                        <div className="absolute top-4 left-4">
                          <span className="bg-white/90 text-orange-600 px-4 py-1 rounded-full text-sm font-semibold capitalize shadow-md">
                            {mealType}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col">

                        <div className="flex justify-between items-start gap-4">
                          <h2 className="text-2xl font-bold text-gray-900">
                            {meal.title}
                          </h2>

                          <span className="text-xl font-extrabold text-orange-500">
                            ₹{meal.price}
                          </span>
                        </div>

                        <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                          {meal.description}
                        </p>

                        {/* Timing */}
                        <div className="mt-6 flex justify-between border-t pt-5">

                          <div>
                            <p className="text-xs text-gray-500 uppercase">
                              Served At
                            </p>

                            <p className="font-semibold text-gray-800 mt-1">
                              {mealTimings[mealType].serve}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-xs text-gray-500 uppercase">
                              Order Before
                            </p>

                            <p className="font-semibold text-red-500 mt-1">
                              {mealType === "breakfast"
                                ? "6:30 AM"
                                : mealType === "lunch"
                                  ? "12:00 PM"
                                  : "7:00 PM"}
                            </p>
                          </div>
                        </div>

                        {/* Button */}
                        <button
                          disabled={!available}
                          onClick={() =>
                            handlePayment({
                              ...meal,
                              mealType
                            })
                          }
                          className={`mt-6 w-full py-3.5 rounded-2xl font-semibold transition-all duration-300 ${available
                            ? "bg-orange-500 hover:bg-orange-600 text-white shadow-md"
                            : "bg-gray-200 text-gray-500 cursor-not-allowed"
                            }`}
                        >
                          {available
                            ? "Place Order"
                            : "Ordering Closed"}
                        </button>

                        {/* Countdown */}
                        {available && (
                          <div className="mt-4 text-center">
                            <p className="text-sm text-orange-600 font-medium bg-orange-50 border border-orange-100 rounded-xl py-3 px-4">
                              ⏳ {mealStatus.text}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              }
            )}
        </div>
      </div>

      {/* PAYMENT MODAL */}
      <AnimatePresence>

        {selectedMeal && !paymentSuccess && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4"
          >

            <motion.div
              initial={{ scale: 0.8, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            >

              <h2 className="text-3xl font-bold text-gray-900 text-center">
                Complete Payment
              </h2>

              <p className="text-center text-gray-500 mt-2">
                Scan QR to pay for your meal
              </p>

              {/* QR */}
              <div className="mt-8 flex justify-center">
                <img
                  src="/images/qr.png" // YOUR QR IMAGE
                  alt="QR Code"
                  className="w-64 h-64 rounded-2xl border"
                />
              </div>

              {/* Meal Info */}
              <div className="mt-6 bg-orange-50 rounded-2xl p-4">

                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Meal
                  </span>

                  <span className="font-semibold">
                    {selectedMeal.title}
                  </span>
                </div>

                <div className="flex justify-between mt-2">
                  <span className="text-gray-600">
                    Price
                  </span>

                  <span className="font-bold text-orange-600">
                    ₹{selectedMeal.price}
                  </span>
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-8 flex gap-4">

                <button
                  onClick={() => setSelectedMeal(null)}
                  className="flex-1 py-3 rounded-2xl border border-gray-300 font-semibold hover:bg-gray-100 transition"
                >
                  Cancel
                </button>

                <button
                  onClick={handlePayment}
                  className="flex-1 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition"
                >
                  I've Paid
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SUCCESS MODAL */}
      <AnimatePresence>

        {paymentSuccess && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4"
          >

            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl"
            >

              <div className="text-6xl">
                🎉
              </div>

              <h2 className="text-3xl font-bold text-gray-900 mt-4">
                Order Successful
              </h2>

              <p className="text-gray-600 mt-3">
                Your order has been placed successfully.
              </p>

              <button
                onClick={() => {
                  setPaymentSuccess(false);
                  setSelectedMeal(null);
                }}
                className="mt-8 w-full py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-semibold transition"
              >
                Continue
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Order;