import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import weeklyMenu from "../data/weeklyMenu.json";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 }
};

function Pricing() {
  const navigate = useNavigate();

  // Current time
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  // Current day
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long"
  });

  // Today's menu
  const todaysMenu = weeklyMenu.find(
    (menu) => menu.day === today
  );

  // Meal timings
  const mealTimings = {
    breakfast: {
      cutoff: 390 // 6:30 AM
    },
    lunch: {
      cutoff: 720 // 12 PM
    },
    dinner: {
      cutoff: 1140 // 7 PM
    }
  };

  // Find next available meal
  let nextMeal = null;

  if (todaysMenu) {
    for (const [mealType, meal] of Object.entries(todaysMenu.meals)) {

      if (currentMinutes <= mealTimings[mealType].cutoff) {
        nextMeal = {
          mealType,
          ...meal
        };
        break;
      }
    }
  }

  const plans = [
    nextMeal
      ? {
          name: `Today's ${nextMeal.mealType}`,
          duration: "Available Now",
          meals: 1,
          price: nextMeal.price,
          highlight: false,
          badge: "Order Now",
          type: "order",
          description: nextMeal.description,
          image: nextMeal.image,
          features: [
            "Freshly Prepared",
            "Limited Time Ordering",
            "Home-Style Taste",
            "Fast Delivery"
          ]
        }
      : {
          name: "One-Time Order",
          duration: "Single Meal",
          meals: 1,
          price: 120,
          pricePrefix: "Starting from",
          highlight: false,
          badge: "Quick Order",
          type: "order",
          description:
            "Craving a delicious home-cooked meal? Order instantly anytime.",
          features: [
            "Freshly Prepared on Order",
            "Authentic Home-Style Taste",
            "Hygienically Packed",
            "Fast & Reliable Delivery"
          ]
        },

    {
      name: "Daily Plan",
      duration: "1 Day",
      meals: 3,
      price: 300,
      highlight: false,
      badge: "Try Once",
      type: "subscription",
      description:
        "Perfect for those days when you just don’t feel like cooking.",
      features: [
        "3 Home-Style Meals",
        "Breakfast, Lunch & Dinner",
        "Freshly Cooked Daily",
        "No Subscription Required"
      ]
    },

    {
      name: "Weekly Plan",
      duration: "7 Days",
      meals: 21,
      price: 1800,
      highlight: false,
      badge: "Most Flexible",
      type: "subscription",
      description:
        "Ideal for exploring our service before committing long-term.",
      features: [
        "21 Nutritious Meals",
        "Breakfast, Lunch & Dinner",
        "Freshly Cooked Daily",
        "Free Delivery",
        "Affordable & Convenient"
      ]
    },

    {
      name: "Monthly Plan",
      duration: "30 Days",
      meals: 90,
      price: 6000,
      highlight: true,
      badge: "Best Value",
      type: "subscription",
      description:
        "Perfect for students and professionals who need daily home-cooked meals.",
      features: [
        "90 Home-Style Meals",
        "Breakfast, Lunch & Dinner",
        "Freshly Cooked Daily",
        "Free Priority Delivery",
        "Assured Timely Service",
        "Maximum Savings"
      ]
    }
  ];

  return (
    <section className="py-14 px-4 sm:px-6 sm:py-20 bg-gradient-to-b from-orange-50 via-white to-gray-50">

      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-3">
        Choose Your Meal Plan
      </h2>

      <p className="text-center text-sm sm:text-base text-gray-600 max-w-2xl mx-auto mb-10 sm:mb-12">
        Whether you need a meal for today, want to try us for a few days,
        or rely on daily home-cooked food, we have the perfect plan for you.
      </p>

      {/* Cards */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto items-stretch"
      >

        {plans.map((plan, index) => {

          const costPerMeal = Math.round(plan.price / plan.meals);

          return (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 200 }}
              className={`relative bg-white p-6 sm:p-8 rounded-2xl sm:rounded-3xl border shadow-sm hover:shadow-lg transition duration-300 flex flex-col h-full ${
                plan.highlight
                  ? "border-orange-500 shadow-lg sm:shadow-xl"
                  : "border-gray-200"
              }`}
            >

              {/* Badge */}
              <span
                className={`absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-semibold px-4 py-1 rounded-full shadow ${
                  plan.highlight
                    ? "bg-orange-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {plan.badge}
              </span>

              {/* Meal Image */}
              {plan.image && (
                <div className="mt-4 mb-5 overflow-hidden rounded-2xl">
                  <img
                    src={plan.image}
                    alt={plan.name}
                    className="w-full h-44 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              )}

              {/* Content */}
              <div className="flex flex-col flex-grow">

                {/* Plan Name */}
                <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 text-center">
                  {plan.name}
                </h3>

                {/* Description */}
                <p className="hidden sm:block text-sm text-gray-500 text-center mt-2">
                  {plan.description}
                </p>

                {/* Duration */}
                <p className="text-sm text-gray-500 text-center mt-3">
                  {plan.duration}
                </p>

                {/* Price Prefix */}
                {plan.type === "order" && !plan.image && (
                  <p className="text-xs sm:text-sm text-orange-500 font-medium text-center mt-2">
                    {plan.pricePrefix}
                  </p>
                )}

                {/* Price */}
                <p className="text-3xl sm:text-4xl font-extrabold text-center text-gray-900 mt-2">
                  ₹{plan.price}
                </p>

                {/* Cost per meal */}
                {plan.type !== "order" && plan.meals > 1 && (
                  <p className="text-xs sm:text-sm text-gray-500 text-center">
                    ₹{costPerMeal} per meal
                  </p>
                )}

                {/* Meals Included */}
                <div className="mt-4 text-center">
                  <span className="bg-orange-100 text-orange-600 text-xs sm:text-sm font-medium px-4 py-1 rounded-full">
                    {plan.meals}{" "}
                    {plan.meals === 1 ? "Meal" : "Meals"} Included
                  </span>
                </div>

                {/* Features */}
                <ul className="mt-4 sm:mt-6 space-y-2 sm:space-y-3 text-gray-600">
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className={`flex items-center gap-2 text-sm ${
                        idx >= 3 ? "hidden sm:flex" : "flex"
                      }`}
                    >
                      <FaCheckCircle className="text-green-500 text-xs sm:text-sm" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button */}
              <button
  onClick={() => {

    if (plan.type === "order") {
      navigate("/order");
      return;
    }

    const message = `Hello Bhojanam 👋

I want to subscribe to the following meal plan:

📦 Plan: ${plan.name}

💰 Price: ₹${plan.price}

🍽 Meals Included: ${plan.meals}

Please provide further details.`;

    window.open(
      `https://wa.me/91${import.meta.env.VITE_WHATSAPP_NUM}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }}
                className={`mt-8 w-full py-2.5 sm:py-3 rounded-xl font-semibold text-sm sm:text-base transition ${
                  plan.highlight
                    ? "bg-orange-500 hover:bg-orange-600 text-white"
                    : plan.type === "order"
                    ? "bg-green-500 hover:bg-green-600 text-white"
                    : "bg-gray-100 hover:bg-orange-500 hover:text-white text-gray-800"
                }`}
              >
                {plan.type === "order"
                  ? "Order Now"
                  : "Subscribe Now"}
              </button>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Footer Note */}
      <p className="text-center text-gray-500 text-xs sm:text-sm mt-10 sm:mt-12">
        *Starting price may vary based on meal selection • No hidden charges •
        Pause anytime • Fresh meals prepared daily
      </p>
    </section>
  );
}

export default Pricing;