import React from "react";
import { motion } from "framer-motion";
import weeklyMenu from "../data/weeklyMenu.json";
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

function Menu() {
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long"
  });
  const sortedMenu = [
    ...weeklyMenu.filter((day) => day.day === today),
    ...weeklyMenu.filter((day) => day.day !== today)
  ];

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-orange-50 via-white to-yellow-50">

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="text-orange-500 font-semibold tracking-[0.25em] uppercase text-sm">
            Our Menu
          </span>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-28"
        >
          {sortedMenu.map((dayData, index) => {
            const isToday = dayData.day === today;

            return (
              <motion.div
                key={index}
                variants={item}
                className="relative"
              >
                <div className="flex items-center justify-between mb-10 flex-wrap gap-5">

                  <div className="flex items-center gap-5">
                    <div
                      className={`w-3 rounded-full ${isToday
                        ? "h-16 bg-orange-500"
                        : "h-12 bg-gray-300"
                        }`}
                    ></div>

                    <div>
                      <div className="flex items-center gap-4 flex-wrap">
                        <h2
                          className={`font-bold ${isToday
                            ? "text-5xl text-gray-900"
                            : "text-3xl text-gray-500"
                            }`}
                        >
                          {dayData.day}
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cards */}
                <div
                  className={`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 transition-all duration-500 ${isToday ? "" : "opacity-90"
                    }`}
                >
                  {Object.entries(dayData.meals).map(
                    ([mealType, meal], idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{
                          y: -10,
                          scale: 1.02
                        }}
                        transition={{ duration: 0.3 }}
                        className="group relative"
                      >
                        <div
                          className={`relative overflow-hidden rounded-3xl border h-full ${isToday
                            ? "bg-white border-orange-100 shadow-2xl"
                            : "bg-white/80 border-gray-200 shadow-md"
                            }`}
                        >
                          {!isToday && (
                            <div className="absolute inset-0 z-20 bg-black/20 backdrop-blur-[1px] flex items-end justify-center pb-6 transition-all duration-300">

                              {/* Small Label */}
                              <span className="bg-white/55 text-gray-800 px-4 py-2 rounded-full text-xs font-semibold shadow-md">
                                {dayData.day}'s Menu
                              </span>
                            </div>
                          )}

                          {/* Image */}
                          <div className="overflow-hidden relative">
                            <img
                              src={meal.image}
                              alt={meal.title}
                              className={`w-full object-cover transition-transform duration-700 ${isToday
                                ? "h-72 group-hover:scale-110"
                                : "h-64 grayscale-[25%]"
                                }`}
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

                            {/* Meal Type */}
                            <div className="absolute top-5 left-5">
                              <span
                                className={`px-4 py-1 rounded-full text-sm font-semibold backdrop-blur-md ${isToday
                                  ? "bg-white/90 text-orange-600"
                                  : "bg-gray-200/90 text-gray-700"
                                  }`}
                              >
                                {mealType}
                              </span>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="p-6">
                            <div className="flex justify-between items-start gap-4">
                              <h3
                                className={`font-bold leading-snug ${isToday
                                  ? "text-3xl text-gray-900"
                                  : "text-2xl text-gray-600"
                                  }`}
                              >
                                {meal.title}
                              </h3>

                              <span
                                className={`font-extrabold whitespace-nowrap ${isToday
                                  ? "text-2xl text-orange-500"
                                  : "text-xl text-gray-500"
                                  }`}
                              >
                                ₹{meal.price}
                              </span>
                            </div>

                            <p
                              className={`mt-4 leading-relaxed ${isToday
                                ? "text-gray-600"
                                : "text-gray-500"
                                }`}
                            >
                              {meal.description}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )
                  )}
                </div>


              </motion.div>
            );
          })}
          
        </motion.div>
      </div>
    </section>
  );
}

export default Menu;