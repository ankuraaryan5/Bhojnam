import React from "react";
import { motion } from "framer-motion";
import {
  FaUtensils,
  FaLeaf,
  FaTruck,
  FaHeart,
  FaUsers,
  FaClock,
  FaStar,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

function About() {
  return (
    <div className="bg-white text-gray-800">
      {/* ================= HERO SECTION ================= */}
      <section className="bg-gradient-to-br from-orange-50 via-white to-green-50 py-24 px-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-6xl mx-auto text-center"
        >
          <motion.h1
            variants={item}
            className="text-4xl md:text-5xl font-extrabold leading-tight"
          >
            Bringing the Taste of{" "}
            <span className="text-orange-500">Home</span> to Your Doorstep
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto"
          >
            We deliver fresh, hygienic, and home-style meals crafted with love.
            Whether you're a student, a busy professional, or away from family,
            our tiffin service ensures you never miss the comfort of ghar ka
            khana.
          </motion.p>
        </motion.div>
      </section>

      {/* ================= OUR STORY ================= */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.img
            src="https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg"
            alt="Home-cooked meal"
            className="rounded-3xl shadow-lg"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          />

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Our Story</h2>
            <p className="text-gray-600 leading-relaxed">
              Founded with a simple mission—to provide nutritious and
              affordable home-style meals—our tiffin service was born out of the
              longing for homemade food. We understand how difficult it is to
              maintain a healthy diet while managing busy schedules.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              Every meal is prepared with fresh ingredients, authentic recipes,
              and utmost care to ensure quality and taste. Our goal is to bring
              warmth, comfort, and convenience to your everyday life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Why Choose Us?</h2>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8"
          >
            {[
              {
                icon: <FaUtensils />,
                title: "Homely Taste",
                desc: "Authentic flavors just like home-cooked meals.",
              },
              {
                icon: <FaLeaf />,
                title: "Fresh Ingredients",
                desc: "Prepared daily using high-quality ingredients.",
              },
              {
                icon: <FaTruck />,
                title: "Timely Delivery",
                desc: "Reliable and prompt delivery every day.",
              },
              {
                icon: <FaHeart />,
                title: "Made with Love",
                desc: "Cooked with care to nourish your body and soul.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={item}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition"
              >
                <div className="text-orange-500 text-3xl mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-lg">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm mt-2">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <section className="py-20 px-6 bg-orange-500 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">
          {[
            { icon: <FaUsers />, value: "5,000+", label: "Happy Customers" },
            { icon: <FaUtensils />, value: "1,00,000+", label: "Meals Delivered" },
            { icon: <FaClock />, value: "24/7", label: "Support Available" },
            { icon: <FaStar />, value: "4.8★", label: "Customer Rating" },
          ].map((stat, index) => (
            <div key={index}>
              <div className="text-3xl mb-2 flex justify-center">
                {stat.icon}
              </div>
              <h3 className="text-2xl font-bold">{stat.value}</h3>
              <p className="text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FOUNDER SECTION ================= */}
      <section className="py-24 px-6 bg-gradient-to-br from-orange-50 via-white to-green-50">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-white rounded-3xl shadow-xl p-10 md:p-14 text-center relative overflow-hidden">
            {/* Decorative Glow */}
            <div className="absolute -top-20 -right-20 w-60 h-60 bg-orange-200 rounded-full blur-3xl opacity-40"></div>
            <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-green-200 rounded-full blur-3xl opacity-40"></div>

            {/* Founder Avatar */}
            <img
              src="https://ui-avatars.com/api/?name=Ankur&background=F97316&color=fff&size=200"
              alt="Ankur"
              className="w-32 h-32 rounded-full mx-auto border-4 border-orange-500 shadow-lg"
            />

            <h3 className="text-3xl font-bold mt-6 text-gray-800">
              Ankur
            </h3>
            <p className="text-orange-500 font-semibold">
              Founder & Developer
            </p>

            <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed">
              Built with passion to deliver the comfort of home-cooked meals to
              all. This platform blends technology with
              tradition to ensure no one misses the warmth of{" "}
              <em>ghar ka khana</em>.
            </p>
          </div>
        </motion.div>
      </section>
      <section className="py-20 px-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Experience the Taste of Home?
          </h2>
          <p className="mt-4 text-orange-100">
            Subscribe today and enjoy fresh, hygienic, and delicious meals
            delivered straight to your doorstep.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <Link to="/menu">
              <button className="bg-white text-orange-600 font-semibold px-8 py-3 rounded-full shadow-md hover:bg-gray-100 transition flex items-center gap-2">
                View Menu <FiArrowRight />
              </button>
            </Link>
            <a href={`tel:+${import.meta.env.VITE_WHATSAPP_NUM}`}>
              <button className="border border-white px-8 py-3 rounded-full hover:bg-white hover:text-orange-600 transition">
                Subscribe Now
              </button>
            </a>
          </div>
          <p className="mt-6 text-sm text-orange-100 flex items-center justify-center gap-2">
            Made with <FaHeart /> for food lovers
          </p>
        </motion.div>
      </section>
    </div>
  );
}

export default About;