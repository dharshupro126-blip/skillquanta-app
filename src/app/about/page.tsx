export default function AboutPage() {
  return (
    <div className="text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent"></div>
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-white">About</span>{" "}
            <span className="text-blue-400">SkillQuanta</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We are on a mission to democratize skill acquisition and create a global community
            of lifelong learners.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#0A1428] p-8 md:p-12 rounded-lg border border-gray-800">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-gray-300 mb-6 text-lg">
              At SkillQuanta, we believe that everyone deserves access to quality education and skill development opportunities. Our platform is designed to connect learners with mentors, creating a collaborative environment where knowledge flows freely.
            </p>
            <p className="text-gray-300 mb-6 text-lg">
              We're building a future where skills are the currency of opportunity, and where anyone with the desire to learn can find the resources they need to succeed.
            </p>
            <p className="text-gray-300 text-lg">
              Through our AI-powered learning paths, community forums, and skill matching system, we're making it easier than ever to acquire new skills and advance your career or personal growth.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#0A1428] p-6 rounded-lg border border-gray-800">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Accessibility</h3>
              <p className="text-gray-400">
                We believe education should be accessible to everyone, regardless of background or circumstances.
              </p>
            </div>
            
            <div className="bg-[#0A1428] p-6 rounded-lg border border-gray-800">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Community</h3>
              <p className="text-gray-400">
                We foster a supportive community where learners and mentors can connect, collaborate, and grow together.
              </p>
            </div>
            
            <div className="bg-[#0A1428] p-6 rounded-lg border border-gray-800">
              <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Innovation</h3>
              <p className="text-gray-400">
                We leverage cutting-edge technology to create personalized learning experiences that adapt to individual needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#0A1428] p-6 rounded-lg border border-gray-800 text-center">
              <div className="w-24 h-24 bg-blue-500/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-blue-400">JD</span>
              </div>
              <h3 className="text-xl font-semibold mb-1">Jane Doe</h3>
              <p className="text-blue-400 mb-4">Founder & CEO</p>
              <p className="text-gray-400">
                Passionate about democratizing education and creating opportunities for lifelong learners.
              </p>
            </div>
            
            <div className="bg-[#0A1428] p-6 rounded-lg border border-gray-800 text-center">
              <div className="w-24 h-24 bg-blue-500/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-blue-400">JS</span>
              </div>
              <h3 className="text-xl font-semibold mb-1">John Smith</h3>
              <p className="text-blue-400 mb-4">CTO</p>
              <p className="text-gray-400">
                AI expert with a vision for creating intelligent learning systems that adapt to individual needs.
              </p>
            </div>
            
            <div className="bg-[#0A1428] p-6 rounded-lg border border-gray-800 text-center">
              <div className="w-24 h-24 bg-blue-500/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-blue-400">AJ</span>
              </div>
              <h3 className="text-xl font-semibold mb-1">Alex Johnson</h3>
              <p className="text-blue-400 mb-4">Head of Community</p>
              <p className="text-gray-400">
                Community builder focused on creating meaningful connections between learners and mentors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us CTA */}
      <section className="py-16 px-4 bg-[#0A1428]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Join Our Mission</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of a community that's changing the way people learn and grow. Start your journey with SkillQuanta today.
          </p>
          <a 
            href="/get-started" 
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-md text-lg font-medium transition-colors inline-block"
          >
            Get Started
          </a>
        </div>
      </section>
    </div>
  );
}