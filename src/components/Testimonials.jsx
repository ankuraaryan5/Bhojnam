import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Rahul Sharma",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "The food tastes just like home. As a bachelor, this service has been a blessing!",
    rating: 5
  },
  {
    name: "Ananya Gupta",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Fresh, hygienic, and always on time. Perfect for my busy work schedule.",
    rating: 5
  },
  {
    name: "Priya Verma",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    review:
      "Affordable and delicious meals every day. Highly recommended!",
    rating: 5
  },
  {
    name: "Amit Patel",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    review:
      "Reliable service with consistent quality. The monthly plan is worth it.",
    rating: 5
  },
  {
    name: "Sneha Iyer",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
    review:
      "Feels like maa ke haath ka khana. Truly comforting and satisfying.",
    rating: 5
  }
];
function Testimonials() {
  return (
    <section className="py-20 px-6 bg-gray-50 overflow-hidden">
      <h2 className="text-4xl font-bold text-center mb-4">
        Loved by Customers ❤️
      </h2>
      <p className="text-center text-gray-600 mb-12">
        Trusted by students, professionals, and families across the city.
      </p>
      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear"
          }}
        >
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={index}
              className="min-w-[300px] md:min-w-[340px] bg-white border p-6 rounded-2xl shadow-sm hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">
                    {testimonial.name}
                  </h4>
                  <div className="flex text-yellow-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                "{testimonial.review}"
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
export default Testimonials;