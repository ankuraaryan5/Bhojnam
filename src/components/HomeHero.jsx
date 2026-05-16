import { motion } from "framer-motion";

const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const item = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0 }
};

const heroImage =
    "https://images.unsplash.com/photo-1657196118354-f25f29fe636d?q=80&w=1200&auto=format&fit=crop";

function HomeHero() {
    return (
        <section className="relative min-h-screen flex items-center bg-white lg:bg-white">
            {/* Mobile Background Image */}
            <div
                className="absolute inset-0 lg:hidden bg-cover bg-center"
                style={{ backgroundImage: `url(${heroImage})` }}
            >
                {/* Dark Overlay for Readability */}
                <div className="absolute inset-0 bg-black/55"></div>
            </div>

            {/* Content */}
            <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="max-w-xl text-white lg:text-gray-900"
                >
                    <motion.p
                        variants={item}
                        className="text-sm mb-3 text-gray-200 lg:text-gray-500"
                    >
                        Daily meals or just a quick bite — your choice.
                    </motion.p>

                    <motion.h1
                        variants={item}
                        className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight"
                    >
                        <span className="text-white lg:text-gray-800">
                            That Ghar Wala Taste,
                        </span>
                        <br />
                        <span className="text-yellow-400 lg:text-yellow-500">
                            Now at Your Fingertips.
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={item}
                        className="mt-4 text-sm text-gray-200 lg:text-gray-500"
                    >
                        ✅ No forced subscription • 🍲 Fresh daily • 🛵 Fast delivery
                    </motion.p>
                </motion.div>

                {/* Desktop Image Section */}
                <div className="relative hidden lg:flex justify-center items-center">
                    <div className="relative w-[420px] h-[420px] bg-orange-500 rounded-[60%_40%_50%_70%] overflow-hidden shadow-xl">
                        <img
                            src={heroImage}
                            alt="Delicious Home-Cooked Meal"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Floating Cards */}
                    <div className="absolute top-6 left-0 bg-white px-4 py-3 rounded-xl shadow-lg text-sm w-60">
                        🍛 <span className="font-semibold">Order Accepted!</span>
                        <p className="text-gray-500 text-xs mt-1">
                            We have received your order.
                        </p>
                    </div>

                    <div className="absolute top-40 right-0 bg-white px-4 py-3 rounded-xl shadow-lg text-sm w-60">
                        👨‍🍳 <span className="font-semibold">Preparing Your Meal</span>
                        <p className="text-gray-500 text-xs mt-1">
                            Freshly cooking in the kitchen...
                        </p>
                    </div>

                    <div className="absolute bottom-6 left-10 bg-white px-4 py-3 rounded-xl shadow-lg text-sm w-60">
                        🛵 <span className="font-semibold">Out for Delivery!</span>
                        <p className="text-gray-500 text-xs mt-1">
                            Rider arriving in 20 mins.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HomeHero;