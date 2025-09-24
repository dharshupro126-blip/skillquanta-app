"use client";

export default function CertificatePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Certificates</h1>
          <p className="text-xl text-gray-400">Showcase your achievements and skills</p>
        </div>

        <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-6">Your Certificates</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#060F1A] border border-gray-700 rounded-lg p-4 hover:border-blue-500/50 transition-colors">
              <div className="mb-4">
                <h3 className="font-medium text-lg">Frontend Development</h3>
                <p className="text-gray-400 text-sm">Completed on May 15, 2023</p>
              </div>
              <div className="flex justify-between items-center">
                <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">
                  Verified
                </span>
                <button className="text-blue-400 hover:text-blue-300 text-sm">
                  View Certificate
                </button>
              </div>
            </div>
            
            <div className="bg-[#060F1A] border border-gray-700 rounded-lg p-4 hover:border-blue-500/50 transition-colors">
              <div className="mb-4">
                <h3 className="font-medium text-lg">React Fundamentals</h3>
                <p className="text-gray-400 text-sm">Completed on June 2, 2023</p>
              </div>
              <div className="flex justify-between items-center">
                <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-xs">
                  Verified
                </span>
                <button className="text-blue-400 hover:text-blue-300 text-sm">
                  View Certificate
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-6">In Progress</h2>
          
          <div className="space-y-4">
            <div className="bg-[#060F1A] border border-gray-700 rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-medium text-lg">Data Science Fundamentals</h3>
                  <p className="text-gray-400 text-sm mt-1">Started on July 10, 2023</p>
                </div>
                <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs">
                  65% Complete
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2.5 mb-3">
                <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: "65%" }}></div>
              </div>
              <div className="text-right">
                <button className="text-blue-400 hover:text-blue-300 text-sm">
                  Continue Learning
                </button>
              </div>
            </div>
            
            <div className="bg-[#060F1A] border border-gray-700 rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-medium text-lg">TypeScript Advanced</h3>
                  <p className="text-gray-400 text-sm mt-1">Started on August 5, 2023</p>
                </div>
                <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-xs">
                  30% Complete
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2.5 mb-3">
                <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: "30%" }}></div>
              </div>
              <div className="text-right">
                <button className="text-blue-400 hover:text-blue-300 text-sm">
                  Continue Learning
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-6">Certificate Benefits</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-medium mb-2">Career Advancement</h3>
              <p className="text-gray-400 text-sm">Boost your resume with industry-recognized credentials</p>
            </div>
            
            <div className="text-center p-4">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-medium mb-2">Network Access</h3>
              <p className="text-gray-400 text-sm">Connect with other certified professionals</p>
            </div>
            
            <div className="text-center p-4">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-medium mb-2">Verified Skills</h3>
              <p className="text-gray-400 text-sm">Demonstrate your expertise with blockchain verification</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}