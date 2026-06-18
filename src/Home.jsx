import { motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Star,
  Clock,
  UtensilsCrossed,
} from "lucide-react";

export default function Home() {
  return (
    <div className="bg-white text-gray-900 overflow-x-hidden">

      {/* HERO SECTION */}
      <section
        className="h-screen relative flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white px-4"
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-4">
            The Prince Restaurant
          </h1>

          <p className="text-xl md:text-2xl mb-8">
            Bengali • Indian • Chinese • Tandoor
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <button className="bg-yellow-500 hover:bg-yellow-600 px-8 py-4 rounded-full font-semibold">
              View Menu
            </button>

            <button className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition">
              Order Now
            </button>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.img
            whileHover={{ scale: 1.05 }}
            src="/restaurant.jpg"
            alt=""
            className="rounded-3xl shadow-2xl"
          />

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-5xl font-bold mb-6">
              Welcome To The Prince
            </h2>

            <p className="text-lg leading-8 text-gray-600">
              Located in Kharagpur, The Prince Restaurant serves
              authentic Bengali, Indian, Chinese and Tandoori
              cuisine with premium quality ingredients and
              exceptional hospitality.
            </p>
          </motion.div>
        </div>
      </section>

      {/* SPECIALITIES */}
      <section className="bg-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold mb-14">
            Our Specialities
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              "Indian Cuisine",
              "Chinese Cuisine",
              "Sea Food",
              "Tandoor Specials",
            ].map((item) => (
              <motion.div
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                key={item}
                className="bg-white rounded-3xl shadow-lg p-8 text-center"
              >
                <UtensilsCrossed
                  size={50}
                  className="mx-auto mb-4 text-yellow-500"
                />

                <h3 className="text-2xl font-bold">
                  {item}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR DISHES */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold mb-14">
            Popular Dishes
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              "Paneer Butter Masala",
              "Chicken Lollipop",
              "Fish Chilli Dry",
              "Prawn Schezwan",
            ].map((dish) => (
              <motion.div
                whileHover={{ scale: 1.05 }}
                key={dish}
                className="rounded-3xl overflow-hidden shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1544025162-d76694265947"
                  alt=""
                  className="h-60 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="font-bold text-xl">
                    {dish}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTERS */}
      <section className="bg-black text-white py-24">

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 text-center gap-8">

          <div>
            <h3 className="text-5xl font-bold text-yellow-500">
              5000+
            </h3>
            <p>Happy Customers</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold text-yellow-500">
              50+
            </h3>
            <p>Menu Items</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold text-yellow-500">
              4+
            </h3>
            <p>Cuisine Types</p>
          </div>

          <div>
            <h3 className="text-5xl font-bold text-yellow-500">
              100%
            </h3>
            <p>Fresh Ingredients</p>
          </div>

        </div>
      </section>

      {/* DELIVERY */}
      <section className="py-24 bg-yellow-500 text-center">

        <h2 className="text-5xl font-bold mb-6">
          Fast Home Delivery
        </h2>

        <p className="text-xl mb-8">
          Enjoy your favourite meals at home.
        </p>

        <a
          href="tel:08967622062"
          className="bg-black text-white px-10 py-4 rounded-full inline-flex items-center gap-3"
        >
          <Phone />
          08967622062
        </a>

      </section>

      {/* CONTACT */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold mb-14">
            Contact Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="text-center">
              <Phone className="mx-auto mb-3" />
              <p>08967622062</p>
            </div>

            <div className="text-center">
              <MapPin className="mx-auto mb-3" />
              <p>Kharagpur, West Bengal</p>
            </div>

            <div className="text-center">
              <Clock className="mx-auto mb-3" />
              <p>Open Daily</p>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-10 text-center">

        <h3 className="text-3xl font-bold mb-3">
          The Prince Restaurant
        </h3>

        <p>
          Bengali • Indian • Chinese • Tandoor
        </p>

        <p className="mt-4 text-gray-400">
          © 2026 The Prince Restaurant
        </p>

      </footer>
    </div>
  );
}