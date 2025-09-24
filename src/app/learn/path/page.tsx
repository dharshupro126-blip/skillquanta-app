"use client";

import Link from "next/link";

export default function LearningPathPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Learning Paths</h1>
          <p className="text-xl text-gray-400">Structured learning journeys to master new skills</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Featured Learning Paths */}
          <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 hover:border-blue-500/50 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-semibold">Frontend Development</h2>
              <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded text-sm">Popular</span>
            </div>
            <p className="text-gray-400 mb-4">Master modern frontend development with React, TypeScript and Next.js</p>
            <div className="flex items-center text-sm text-gray-500 mb-6">
              <span className="mr-4">12 weeks</span>
              <span className="mr-4">24 modules</span>
              <span>Beginner friendly</span>
            </div>
            <Link href="/learn/path-generator" className="text-blue-400 hover:text-blue-300 font-medium">
              View Path →
            </Link>
          </div>

          <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 hover:border-blue-500/50 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-semibold">Data Science</h2>
              <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-sm">New</span>
            </div>
            <p className="text-gray-400 mb-4">Learn Python, statistics, machine learning and data visualization</p>
            <div className="flex items-center text-sm text-gray-500 mb-6">
              <span className="mr-4">16 weeks</span>
              <span className="mr-4">32 modules</span>
              <span>Intermediate</span>
            </div>
            <Link href="/learn/path-generator" className="text-blue-400 hover:text-blue-300 font-medium">
              View Path →
            </Link>
          </div>
        </div>

        <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-6">Create Your Custom Path</h2>
          <p className="text-gray-400 mb-6">
            Need a personalized learning journey? Use our AI-powered path generator to create a custom curriculum tailored to your goals.
          </p>
          <Link 
            href="/learn/path-generator" 
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md font-medium transition-colors inline-block"
          >
            Generate Custom Path
          </Link>
        </div>

        <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-6">All Learning Paths</h2>
          
          <div className="space-y-4">
            {[
              { title: "Backend Development", duration: "14 weeks", level: "Intermediate" },
              { title: "Mobile App Development", duration: "10 weeks", level: "Beginner" },
              { title: "DevOps & Cloud", duration: "12 weeks", level: "Advanced" },
              { title: "UI/UX Design", duration: "8 weeks", level: "Beginner" },
              { title: "Blockchain Development", duration: "16 weeks", level: "Advanced" }
            ].map((path, index) => (
              <div key={index} className="flex justify-between items-center border-b border-gray-700 pb-4">
                <div>
                  <h3 className="font-medium">{path.title}</h3>
                  <div className="flex text-sm text-gray-500 mt-1">
                    <span className="mr-4">{path.duration}</span>
                    <span>{path.level}</span>
                  </div>
                </div>
                <Link href="/learn/path-generator" className="text-blue-400 hover:text-blue-300">
                  View Path
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}