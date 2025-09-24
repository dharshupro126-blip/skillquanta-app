"use client";

import { useState } from "react";

type SkillLevel = "Beginner" | "Intermediate" | "Advanced";

type Skill = {
  name: string;
  level: SkillLevel;
};

type LearningPath = {
  title: string;
  description: string;
  duration: string;
  steps: {
    title: string;
    description: string;
    resources: {
      title: string;
      type: "Video" | "Article" | "Course" | "Book";
      link: string;
    }[];
  }[];
};

export default function LearningPathGeneratorPage() {
  const [currentSkills, setCurrentSkills] = useState<Skill[]>([]);
  const [targetSkill, setTargetSkill] = useState("");
  const [targetLevel, setTargetLevel] = useState<SkillLevel>("Intermediate");
  const [timeframe, setTimeframe] = useState("3 months");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPath, setGeneratedPath] = useState<LearningPath | null>(null);
  const [skillInput, setSkillInput] = useState("");
  const [skillLevelInput, setSkillLevelInput] = useState<SkillLevel>("Beginner");

  const addSkill = () => {
    if (skillInput.trim() === "") return;
    
    setCurrentSkills([
      ...currentSkills,
      { name: skillInput.trim(), level: skillLevelInput }
    ]);
    
    setSkillInput("");
    setSkillLevelInput("Beginner");
  };

  const removeSkill = (index: number) => {
    setCurrentSkills(currentSkills.filter((_, i) => i !== index));
  };

  const generatePath = () => {
    if (targetSkill.trim() === "") return;
    
    setIsGenerating(true);
    
    // Simulate API call to generate learning path
    setTimeout(() => {
      // Mock data for demonstration
      const mockLearningPath: LearningPath = {
        title: `Mastering ${targetSkill}`,
        description: `A comprehensive learning path to take you from ${currentSkills.length > 0 ? 'your current skills' : 'scratch'} to ${targetLevel} level in ${targetSkill}.`,
        duration: timeframe,
        steps: [
          {
            title: "Fundamentals",
            description: "Master the core concepts and foundations.",
            resources: [
              {
                title: `${targetSkill} Basics - Complete Guide`,
                type: "Course",
                link: "#"
              },
              {
                title: `Introduction to ${targetSkill} - Best Practices`,
                type: "Article",
                link: "#"
              }
            ]
          },
          {
            title: "Practical Application",
            description: "Apply your knowledge through hands-on projects.",
            resources: [
              {
                title: `Building Real-World Projects with ${targetSkill}`,
                type: "Video",
                link: "#"
              },
              {
                title: `${targetSkill} in Action - Case Studies`,
                type: "Book",
                link: "#"
              }
            ]
          },
          {
            title: "Advanced Concepts",
            description: "Deepen your understanding with advanced topics.",
            resources: [
              {
                title: `Advanced ${targetSkill} Techniques`,
                type: "Course",
                link: "#"
              },
              {
                title: `${targetSkill} Performance Optimization`,
                type: "Article",
                link: "#"
              }
            ]
          }
        ]
      };
      
      setGeneratedPath(mockLearningPath);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="text-white min-h-screen">
      {/* Hero Section */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">AI Learning Path</span>{" "}
            <span className="text-blue-400">Generator</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Tell us what you know and what you want to learn. Our AI will create a personalized learning path just for you.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 pb-20">
        {!generatedPath ? (
          <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-6">Create Your Learning Path</h2>
            
            {/* Current Skills */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Your Current Skills</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {currentSkills.map((skill, index) => (
                  <div 
                    key={index} 
                    className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-md flex items-center"
                  >
                    <span>{skill.name} ({skill.level})</span>
                    <button 
                      onClick={() => removeSkill(index)}
                      className="ml-2 text-gray-400 hover:text-white"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
                {currentSkills.length === 0 && (
                  <p className="text-gray-400 italic">No skills added yet. Add your current skills below.</p>
                )}
              </div>
              
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  className="flex-grow bg-[#060F1A] border border-gray-700 rounded-md py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., JavaScript, Python, Design"
                />
                
                <select
                  value={skillLevelInput}
                  onChange={(e) => setSkillLevelInput(e.target.value as SkillLevel)}
                  className="bg-[#060F1A] border border-gray-700 rounded-md py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                
                <button
                  onClick={addSkill}
                  className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md font-medium transition-colors"
                >
                  Add Skill
                </button>
              </div>
            </div>
            
            {/* Target Skill */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">What Do You Want to Learn?</h3>
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="text"
                  value={targetSkill}
                  onChange={(e) => setTargetSkill(e.target.value)}
                  className="flex-grow bg-[#060F1A] border border-gray-700 rounded-md py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., React, Machine Learning, UX Design"
                />
                
                <select
                  value={targetLevel}
                  onChange={(e) => setTargetLevel(e.target.value as SkillLevel)}
                  className="bg-[#060F1A] border border-gray-700 rounded-md py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>
            
            {/* Timeframe */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Your Learning Timeframe</h3>
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value)}
                className="w-full bg-[#060F1A] border border-gray-700 rounded-md py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="1 month">1 month (intensive)</option>
                <option value="3 months">3 months (recommended)</option>
                <option value="6 months">6 months (relaxed pace)</option>
                <option value="1 year">1 year (part-time)</option>
              </select>
            </div>
            
            {/* Generate Button */}
            <button
              onClick={generatePath}
              disabled={targetSkill.trim() === "" || isGenerating}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-md font-medium transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Your Learning Path...
                </span>
              ) : (
                "Generate Learning Path"
              )}
            </button>
          </div>
        ) : (
          <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 md:p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Your Learning Path</h2>
              <button
                onClick={() => setGeneratedPath(null)}
                className="text-gray-400 hover:text-white"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-blue-400 mb-2">{generatedPath.title}</h3>
              <p className="text-gray-300 mb-4">{generatedPath.description}</p>
              <div className="bg-blue-500/10 text-blue-400 px-4 py-2 rounded-md inline-block">
                Duration: {generatedPath.duration}
              </div>
            </div>
            
            <div className="space-y-8">
              {generatedPath.steps.map((step, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4">
                  <h4 className="text-xl font-semibold mb-2">
                    Step {index + 1}: {step.title}
                  </h4>
                  <p className="text-gray-300 mb-4">{step.description}</p>
                  
                  <h5 className="text-lg font-medium mb-2">Resources:</h5>
                  <ul className="space-y-3">
                    {step.resources.map((resource, resourceIndex) => (
                      <li key={resourceIndex} className="bg-[#060F1A] p-3 rounded-md">
                        <div className="flex items-start">
                          <div className="bg-blue-500/20 p-2 rounded-md mr-3">
                            {resource.type === "Video" && (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            )}
                            {resource.type === "Article" && (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1M19 20a2 2 0 01-2-2V6a2 2 0 00-2-2h-3M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                              </svg>
                            )}
                            {resource.type === "Course" && (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                              </svg>
                            )}
                            {resource.type === "Book" && (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                              </svg>
                            )}
                          </div>
                          <div>
                            <a href={resource.link} className="text-blue-400 hover:underline font-medium">
                              {resource.title}
                            </a>
                            <p className="text-sm text-gray-400">{resource.type}</p>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setGeneratedPath(null)}
                className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-3 px-4 rounded-md font-medium transition-colors"
              >
                Modify Inputs
              </button>
              <button
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-md font-medium transition-colors"
              >
                Save Learning Path
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}