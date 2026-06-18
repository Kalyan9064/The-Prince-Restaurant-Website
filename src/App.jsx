import { motion } from "framer-motion";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  show: {
    opacity: 1,
    y: 0,
  },
};

function App() {
  return (
    <div className="bg-[#0B0B0B] text-white overflow-x-hidden">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="The Prince Restaurant"
              className="w-12 h-12 object-contain"
            />

            <div>
              <h1 className="font-bold text-lg">
                The Prince
              </h1>

              <p className="text-xs text-gray-400">
                Kharagpur
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#about" className="hover:text-[#D4AF37] transition">
              About
            </a>

            <a href="#menu" className="hover:text-[#D4AF37] transition">
              Menu
            </a>

            <a href="#gallery" className="hover:text-[#D4AF37] transition">
              Gallery
            </a>

            <a href="#contact" className="hover:text-[#D4AF37] transition">
              Contact
            </a>
          </div>

          <button className="bg-[#D4AF37] text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition">
            Reserve Table
          </button>

        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative h-screen">

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            <p className="uppercase tracking-[6px] text-[#D4AF37]">
              Kharagpur
            </p>

            <h1 className="text-5xl md:text-8xl font-bold mt-4">
              THE PRINCE
            </h1>

            <h2 className="text-xl md:text-3xl text-gray-200 mt-6">
              Bengali • Indian • Chinese • Tandoor
            </h2>

            <p className="max-w-2xl mx-auto text-gray-300 mt-6 leading-8">
              Experience authentic flavours, premium hospitality
              and memorable dining moments at one of Kharagpur's
              favourite multi-cuisine destinations.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <button className="bg-[#D4AF37] text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
                Explore Menu
              </button>

              <button className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition">
                Book Event
              </button>

            </div>

          </motion.div>

        </div>

      </section>

      {/* ================= ABOUT ================= */}
      <section
        id="about"
        className="py-24 px-6"
      >

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <img
              src="/restaurant.jpg"
              alt="The Prince Restaurant"
              className="rounded-3xl shadow-2xl w-full"
            />

          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >

            <p className="uppercase tracking-[5px] text-[#D4AF37]">
              About The Prince
            </p>

            <h2 className="text-4xl md:text-6xl font-bold mt-4">
              More Than A Restaurant
            </h2>

            <p className="mt-6 text-gray-400 leading-8">
              The Prince Restaurant is a destination where
              great food, warm hospitality and memorable
              celebrations come together.
            </p>

            <p className="mt-4 text-gray-400 leading-8">
              From Bengali classics to North Indian favourites,
              Chinese delicacies and tandoor specials, every
              dish is prepared with passion and quality.
            </p>

            <div className="grid grid-cols-3 gap-6 mt-10">

              <div>
                <h3 className="text-4xl font-bold text-[#D4AF37]">
                  5000+
                </h3>

                <p className="text-gray-400">
                  Happy Guests
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-[#D4AF37]">
                  50+
                </h3>

                <p className="text-gray-400">
                  Signature Dishes
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-bold text-[#D4AF37]">
                  4+
                </h3>

                <p className="text-gray-400">
                  Cuisine Styles
                </p>
              </div>

            </div>

          </motion.div>

        </div>

      </section>

```jsx
{/* ================= CUISINES ================= */}

<section
  id="menu"
  className="py-28 px-6 bg-[#111111]"
>
  <div className="max-w-7xl mx-auto">

    {/* Heading */}
    <div className="text-center mb-20">

      <p className="text-[#D4AF37] uppercase tracking-[6px] text-sm">
        Our Specialities
      </p>

      <h2 className="text-5xl md:text-6xl font-bold mt-4">
        Explore Our Cuisines
      </h2>

      <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
        Discover a rich blend of flavours crafted by our chefs,
        from authentic Bengali delicacies to sizzling Tandoori
        specialties and popular Indo-Chinese favourites.
      </p>

    </div>

    {/* Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

      {[
        {
          image:
            "https://images.unsplash.com/photo-1585937421612-70a008356fbe",
          title: "Bengali Cuisine",
          desc: "Traditional Bengali dishes inspired by heritage recipes and local flavours.",
        },
        {
          image:
            "https://images.unsplash.com/photo-1512058564366-18510be2db19",
          title: "Chinese Cuisine",
          desc: "Delicious Indo-Chinese favourites packed with flavour and freshness.",
        },
        {
          image:
            "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
          title: "North Indian",
          desc: "Rich curries, creamy gravies and signature dishes loved by everyone.",
        },
        {
          image:
            "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
          title: "Tandoor Specials",
          desc: "Freshly grilled kebabs and tandoori delights prepared to perfection.",
        },
      ].map((item) => (
        <motion.div
          key={item.title}
          whileHover={{
            y: -10,
            scale: 1.03,
          }}
          transition={{ duration: 0.3 }}
          className="
            group
            bg-[#181818]
            border
            border-white/10
            hover:border-[#D4AF37]
            rounded-3xl
            overflow-hidden
            transition-all
            duration-500
            shadow-xl
          "
        >

          <div className="overflow-hidden">

            <img
              src={item.image}
              alt={item.title}
              className="
                w-full
                h-64
                object-cover
                group-hover:scale-110
                transition
                duration-700
              "
            />

          </div>

          <div className="p-6">

            <h3 className="text-2xl font-bold group-hover:text-[#D4AF37] transition">
              {item.title}
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              {item.desc}
            </p>

            <button
              className="
                mt-6
                text-[#D4AF37]
                font-semibold
                hover:translate-x-2
                transition
              "
            >
              Explore →
            </button>

          </div>

        </motion.div>
      ))}

    </div>

  </div>
</section>
```



```jsx
{/* ================= SIGNATURE DISHES ================= */}

<section className="py-28 px-6 bg-[#0b0b0b]">

  <div className="max-w-7xl mx-auto">

    {/* Heading */}
    <div className="text-center mb-20">

      <p className="text-[#D4AF37] uppercase tracking-[6px] text-sm">
        Chef's Selection
      </p>

      <h2 className="text-5xl md:text-6xl font-bold mt-4">
        Signature Dishes
      </h2>

      <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
        Discover our most loved dishes crafted with premium ingredients,
        authentic flavours and culinary excellence.
      </p>

    </div>

    {/* Dishes Grid */}
    <div className="grid md:grid-cols-2 gap-10">

      {[
        {
          name: "Chicken Lollipop",
          image:
            "https://images.unsplash.com/photo-1562967916-eb82221dfb92",
          desc: "Crispy, juicy and packed with flavour.",
        },
        {
          name: "Paneer Butter Masala",
          image:
            "https://images.unsplash.com/photo-1631452180519-c014fe946bc7",
          desc: "Creamy tomato gravy with soft paneer cubes.",
        },
        {
          name: "Fish Chilli Dry",
          image:
            "https://images.unsplash.com/photo-1615937657715-bc7b4b7962c1",
          desc: "A spicy Indo-Chinese favourite loved by seafood lovers.",
        },
        {
          name: "Prawn Schezwan",
          image:
            "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
          desc: "Fresh prawns tossed in our signature Schezwan sauce.",
        },
      ].map((dish) => (
        <motion.div
          key={dish.name}
          whileHover={{
            y: -8,
            scale: 1.02,
          }}
          transition={{
            duration: 0.3,
          }}
          className="
            group
            bg-[#141414]
            rounded-3xl
            overflow-hidden
            border
            border-white/10
            hover:border-[#D4AF37]
            transition-all
            duration-500
            shadow-xl
          "
        >

          {/* Image */}
          <div className="overflow-hidden">

            <img
              src={dish.image}
              alt={dish.name}
              className="
                w-full
                h-72
                object-cover
                group-hover:scale-110
                transition
                duration-700
              "
            />

          </div>

          {/* Content */}
          <div className="p-8">

            <h3 className="text-3xl font-bold group-hover:text-[#D4AF37] transition">
              {dish.name}
            </h3>

            <p className="text-gray-400 mt-4 leading-7">
              {dish.desc}
            </p>

            <button
              className="
                mt-6
                text-[#D4AF37]
                font-semibold
                hover:translate-x-2
                transition
              "
            >
              View Dish →
            </button>

          </div>

        </motion.div>
      ))}

    </div>

  </div>

</section>
```


{/* ================= BANQUET ================= */}

<section className="py-28 bg-[#111111]">

  <div className="max-w-6xl mx-auto px-6 text-center">

    <p className="text-[#D4AF37] uppercase tracking-[5px]">
      Events & Celebrations
    </p>

    <h2 className="text-5xl font-bold mt-4">
      Celebrate With Us
    </h2>

    <p className="text-gray-400 max-w-3xl mx-auto mt-6">
      From birthdays and anniversaries to corporate gatherings
      and family celebrations, The Prince provides the perfect
      venue for unforgettable moments.
    </p>

    <div className="grid md:grid-cols-4 gap-6 mt-16">

      {[
        "Birthday Parties",
        "Anniversaries",
        "Corporate Events",
        "Family Gatherings",
      ].map((event) => (
        <div
          key={event}
          className="bg-[#1a1a1a] p-8 rounded-3xl border border-white/10"
        >
          <h3 className="text-xl font-semibold">
            {event}
          </h3>
        </div>
      ))}

    </div>

  </div>

</section>

{/* ================= TESTIMONIALS ================= */}

<section className="py-24 px-6">

  <div className="max-w-6xl mx-auto text-center">

    <p className="text-[#D4AF37] uppercase tracking-[5px]">
      Reviews
    </p>

    <h2 className="text-5xl font-bold mt-4">
      What Our Guests Say
    </h2>

    <div className="grid md:grid-cols-3 gap-8 mt-16">

      {[
        "Excellent food and family atmosphere.",
        "One of the best dining experiences in Kharagpur.",
        "Perfect place for celebrations and gatherings.",
      ].map((review) => (
        <div
          key={review}
          className="bg-[#141414] rounded-3xl p-8 border border-white/10"
        >
          <div className="text-[#D4AF37] text-2xl">
            ★★★★★
          </div>

          <p className="text-gray-300 mt-4">
            {review}
          </p>
        </div>
      ))}

    </div>

  </div>

</section>

{/* ================= CTA ================= */}

<section
  id="contact"
  className="py-28 bg-[#D4AF37] text-black"
>

  <div className="max-w-5xl mx-auto text-center px-6">

    <h2 className="text-5xl font-bold">
      Ready For A Memorable Dining Experience?
    </h2>

    <p className="mt-6 text-xl">
      Reserve your table today and enjoy authentic flavours.
    </p>

    <div className="mt-10">

      <a
        href="tel:08967622062"
        className="bg-black text-white px-10 py-4 rounded-full inline-block"
      >
        Call Now
      </a>

    </div>

  </div>

</section>

<footer className="bg-black py-12 text-center">

  <img
    src="/logo.png"
    alt="Logo"
    className="w-20 mx-auto"
  />

  <h3 className="text-3xl font-bold mt-4">
    The Prince Restaurant
  </h3>

  <p className="text-gray-500 mt-3">
    Bengali • Indian • Chinese • Tandoor
  </p>

  <p className="text-gray-600 mt-8">
    © 2026 The Prince Restaurant. All Rights Reserved.
  </p>

</footer>
    </div>
  );
}

export default App;