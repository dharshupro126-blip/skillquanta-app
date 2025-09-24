"use client";

import { useState } from "react";

export default function SchedulerPage() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  
  // Format date for display
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Sample schedule data
  const scheduleData = [
    { time: "09:00 AM", title: "Frontend Basics", duration: "45 min", type: "Video Lesson" },
    { time: "10:00 AM", title: "JavaScript Practice", duration: "60 min", type: "Exercise" },
    { time: "01:00 PM", title: "React Components", duration: "45 min", type: "Video Lesson" },
    { time: "03:00 PM", title: "Coding Challenge", duration: "30 min", type: "Quiz" },
    { time: "05:00 PM", title: "Community Q&A", duration: "45 min", type: "Live Session" },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Learning Scheduler</h1>
          <p className="text-xl text-gray-400">Organize your learning sessions for maximum productivity</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-1">
            <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 sticky top-24">
              <h2 className="text-2xl font-semibold mb-4">Calendar</h2>
              
              {/* Simple date picker - in a real app, use a proper calendar component */}
              <div className="mb-6">
                <input 
                  type="date" 
                  className="w-full bg-[#060F1A] border border-gray-700 rounded-md py-2 px-3 text-white"
                  onChange={(e) => setSelectedDate(new Date(e.target.value))}
                  value={selectedDate.toISOString().split('T')[0]}
                />
              </div>
              
              <div className="mb-6">
                <h3 className="font-medium mb-3">Upcoming Sessions</h3>
                <div className="space-y-3">
                  {["Tomorrow", "In 2 days", "Next week"].map((day, index) => (
                    <button 
                      key={index}
                      className="w-full text-left py-2 px-3 rounded-md hover:bg-[#060F1A] transition-colors"
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-medium mb-3">Learning Paths</h3>
                <div className="space-y-3">
                  {["Frontend Development", "Data Science", "Mobile Development"].map((path, index) => (
                    <button 
                      key={index}
                      className="w-full text-left py-2 px-3 rounded-md hover:bg-[#060F1A] transition-colors"
                    >
                      {path}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-2">
            <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold">{formatDate(selectedDate)}</h2>
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors">
                  Add Session
                </button>
              </div>
              
              <div className="space-y-4">
                {scheduleData.map((session, index) => (
                  <div key={index} className="bg-[#060F1A] border border-gray-700 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium text-lg">{session.title}</h3>
                        <div className="text-gray-400 text-sm mt-1">
                          {session.time} • {session.duration}
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs ${
                        session.type === "Live Session" 
                          ? "bg-green-500/20 text-green-400" 
                          : session.type === "Quiz" 
                            ? "bg-purple-500/20 text-purple-400"
                            : "bg-blue-500/20 text-blue-400"
                      }`}>
                        {session.type}
                      </span>
                    </div>
                    <div className="flex justify-end mt-3 space-x-2">
                      <button className="text-gray-400 hover:text-white text-sm">Reschedule</button>
                      <button className="text-gray-400 hover:text-white text-sm">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6">
              <h2 className="text-2xl font-semibold mb-4">Weekly Progress</h2>
              <div className="grid grid-cols-7 gap-2 mb-4">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                  <div key={index} className="text-center">
                    <div className="text-sm text-gray-400 mb-2">{day}</div>
                    <div className={`h-16 rounded-md ${
                      index <= 3 ? "bg-blue-500/30 border border-blue-500/50" : "bg-[#060F1A] border border-gray-700"
                    } flex items-center justify-center text-sm`}>
                      {index <= 3 ? (index + 1) * 2 : 0}h
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center text-gray-400">
                <p>You've completed 8 hours of learning this week</p>
                <p className="text-sm mt-1">2 hours ahead of your weekly goal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}