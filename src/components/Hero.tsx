import banner from "../assets/banner.png";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-4">
      <div className="hero py-12">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <img src={banner} alt="Banner" className="max-w-md" />

          <div>
            <h1 className="text-5xl font-bold">Build Your Ideal</h1>
            <h1
              className="inline-block text-4xl font-bold bg-clip-text text-transparent
              bg-[linear-gradient(90deg,#fb923c_10%,#f472b6_40%,#ec4899_80%,#a855f7_100%)]"
            >
              Development Stack
            </h1>

            <p className="py-6  text-slate-500">
              Explore frontend backend database and tooling options
            
  compare them side by side, and put together
 
             stack that this your next project.
            </p>

            <div className="flex gap-2">
              <button
                className="px-3 py-1.5 rounded-xl border-2 text-white font-bold
                bg-[linear-gradient(90deg,#fb923c_30%,#f472b6_60%,#ec4899_90%,#a855f7_100%)]
                hover:opacity-90 transition-all duration-300"
              >
                Explore Technology
              </button>
              <button className="btn btn-ghost rounded-xl border-2 border-gray-500">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;