"use client";

import { useState } from "react";

export default function SkillMatcherPage() {
  const [currentSkills, setCurrentSkills] = useState<string[]>([]);
  const [desiredSkill, setDesiredSkill] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [matchResults, setMatchResults] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddSkill = () => {
    if (skillInput.trim() && !currentSkills.includes(skillInput.trim())) {
      setCurrentSkills([...currentSkills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const handleRemoveSkill = (skill: string) => {
    setCurrentSkills(currentSkills.filter((s) => s !== skill));
  };

  const handleFindMatches = () => {
    if (!desiredSkill.trim()) return;
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setMatchResults({
        matches: [
          { skill: "React", relevance: 95, description: "JavaScript library for building user interfaces" },
          { skill: "TypeScript", relevance: 88, description: "Typed superset of JavaScript" },
          { skill: "Next.js", relevance: 82, description: "React framework for production" },
          { skill: "Tailwind CSS", relevance: 75, description: "Utility-first CSS framework" },
        ],
        prerequisites: ["JavaScript Fundamentals", "HTML & CSS", "Git"],
        resources: [
          { title: "React Documentation", url: "#", type: "Official Docs" },
          { title: "TypeScript Handbook", url: "#", type: "Guide" },
          { title: "Next.js Tutorial", url: "#", type: "Tutorial" },
        ]
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Skill Matcher</h1>
          <p className="text-xl text-gray-400">Find the perfect skills to complement your existing knowledge</p>
        </div>

        <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Your Skills</h2>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {currentSkills.map((skill) => (
              <div key={skill} className="bg-blue-500/20 border border-blue-500/50 rounded-full px-3 py-1 flex items-center">
                <span>{skill}</span>
                <button 
                  onClick={() => handleRemoveSkill(skill)}
                  className="ml-2 text-gray-400 hover:text-white"
                >
                  ×
                </button>
              </div>
            ))}
            {currentSkills.length === 0 && (
              <p className="text-gray-500 italic">Add your current skills to get better matches</p>
            )}
          </div>
          
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
              placeholder="Add a skill you already have..."
              className="flex-1 bg-[#060F1A] border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleAddSkill}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
            >
              Add
            </button>
          </div>

          <h2 className="text-2xl font-semibold mb-4">Desired Skill</h2>
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              value={desiredSkill}
              onChange={(e) => setDesiredSkill(e.target.value)}
              placeholder="What skill do you want to learn?"
              className="flex-1 bg-[#060F1A] border border-gray-700 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={handleFindMatches}
              disabled={isLoading || !desiredSkill.trim()}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? "Finding Matches..." : "Find Matches"}
            </button>
          </div>
        </div>

        {matchResults && (
          <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6">
            <h2 className="text-2xl font-semibold mb-6">Skill Match Results</h2>
            
            <div className="mb-8">
              <h3 className="text-xl font-medium mb-4">Recommended Skills</h3>
              <div className="space-y-4">
                {matchResults.matches.map((match: any, index: number) => (
                  <div key={index} className="bg-[#060F1A] border border-gray-700 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="text-lg font-medium">{match.skill}</h4>
                      <span className="bg-blue-500/20 text-blue-400 px-2 py-1 rounded-md text-sm">
                        {match.relevance}% Match
                      </span>
                    </div>
                    <p className="text-gray-400">{match.description}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mb-8">
              <h3 className="text-xl font-medium mb-4">Prerequisites</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                {matchResults.prerequisites.map((prereq: string, index: number) => (
                  <li key={index}>{prereq}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-medium mb-4">Learning Resources</h3>
              <div className="space-y-3">
                {matchResults.resources.map((resource: any, index: number) => (
                  <div key={index} className="flex justify-between items-center border-b border-gray-700 pb-3">
                    <div>
                      <h4 className="font-medium">{resource.title}</h4>
                      <span className="text-sm text-gray-400">{resource.type}</span>
                    </div>
                    <a href={resource.url} className="text-blue-400 hover:text-blue-300">
                      View Resource
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}