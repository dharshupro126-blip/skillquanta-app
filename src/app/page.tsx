import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="text-white">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">Step into the Hall of</span>{" "}
            <span className="text-blue-400">Skills</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Forge your future with new skills, one exchange at a time.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href="/signup" 
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-medium transition-colors"
            >
              Get Started
            </Link>
            <Link 
              href="/learn/path" 
              className="bg-transparent border border-blue-500 text-blue-400 hover:bg-blue-500/10 px-8 py-3 rounded-md text-lg font-medium transition-colors"
            >
              Explore Paths
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="text-white">Everything You Need to</span>{" "}
            <span className="text-blue-400">Succeed</span>
          </h2>
          <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
            A powerful platform designed to help you grow, connect, and achieve.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-[#0A1428] p-6 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Skill Finder</h3>
              <p className="text-gray-400">
                Connect with peers to exchange knowledge. Teach what you know, learn what you don't.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#0A1428] p-6 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Matching</h3>
              <p className="text-gray-400">
                Our smart algo connects you with the perfect mentor based on your skill and interests.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#0A1428] p-6 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Seamless Chat</h3>
              <p className="text-gray-400">
                Connect easily with your exchange partners through our built-in messaging system.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-[#0A1428] p-6 rounded-lg border border-gray-800 hover:border-blue-500 transition-colors">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Certification</h3>
              <p className="text-gray-400">
                Validate your skills by completing courses and receiving verifiable certificates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skill Matcher Section */}
      <section className="py-20 px-4 bg-[#0A1428]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-6">
            <span className="text-white">Find Your</span>{" "}
            <span className="text-blue-400">Perfect Match</span>
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Enter your skills and interests to find collaborators and mentors.
          </p>

          <div className="bg-[#050A18] p-8 rounded-lg border border-gray-800 max-w-3xl mx-auto">
            <div className="mb-6">
              <label className="block text-gray-300 mb-2 font-medium">Your Skills</label>
              <input 
                type="text" 
                placeholder="e.g., React, Python, Graphic Design"
                className="w-full bg-[#0F172A] border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mb-6">
              <label className="block text-gray-300 mb-2 font-medium">Skills to Learn</label>
              <input 
                type="text" 
                placeholder="e.g., Machine Learning, UI Design"
                className="w-full bg-[#0F172A] border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-md font-medium transition-colors">
              Find Matches
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Ready to</span>{" "}
            <span className="text-blue-400">Level Up</span>{" "}
            <span className="text-white">Your Skills?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Join thousands of learners who are already transforming their careers through skill exchanges.
          </p>
          <Link 
            href="/get-started" 
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-medium transition-colors inline-block"
          >
            Get Started Now
          </Link>
        </div>
      </section>
    </div>
  );
}
