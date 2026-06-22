import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div>

            <p className="text-orange-500 font-semibold mb-3 uppercase tracking-wide">
              Learn Kannada Easily
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Master Kannada With Simple & Practical Lessons
            </h1>

            <p className="text-gray-600 text-lg mb-8">
              Learn Kannada through step-by-step lessons, vocabulary,
              grammar, worksheets, and real-life conversations.
              Perfect for beginners, students, and professionals.
            </p>

            <div className="flex gap-4">
              <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition">
                Start Learning
              </button>

              <button className="border border-orange-500 text-orange-500 px-6 py-3 rounded-lg hover:bg-orange-50 transition">
                Explore Lessons
              </button>
            </div>

          </div>

          {/* Right Image */}
          <div>
            <Image
              src="/for kannada hero.png"
              alt="Learn Kannada"
              width={600}
              height={500}
               style={{ borderRadius: "20px" }}
              className="w-full h-auto"
              priority
            />
          </div>

        </div>

      </div>
    </section>
  );
}