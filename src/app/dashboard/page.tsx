"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome, {user?.displayName || "User"}!</h1>
        <p className="text-gray-400">Your personal SkillQuanta dashboard</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Learning Progress */}
        <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Learning Progress</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400">React Fundamentals</span>
                <span className="text-blue-400">75%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "75%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400">TypeScript Basics</span>
                <span className="text-blue-400">40%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "40%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-gray-400">Next.js Routing</span>
                <span className="text-blue-400">20%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "20%" }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Upcoming Sessions</h2>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="font-medium">Advanced React Patterns</p>
              <p className="text-sm text-gray-400">Today, 3:00 PM</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <p className="font-medium">TypeScript Workshop</p>
              <p className="text-sm text-gray-400">Tomorrow, 10:00 AM</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <p className="font-medium">Next.js Deployment</p>
              <p className="text-sm text-gray-400">Friday, 2:00 PM</p>
            </div>
          </div>
        </div>

        {/* Community Activity */}
        <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Community Activity</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="bg-blue-500/20 p-2 rounded-full mr-3">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <p className="text-sm">Jane replied to your thread</p>
                <p className="text-xs text-gray-400">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-green-500/20 p-2 rounded-full mr-3">
                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
              </div>
              <div>
                <p className="text-sm">Your post received 5 upvotes</p>
                <p className="text-xs text-gray-400">Yesterday</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-purple-500/20 p-2 rounded-full mr-3">
                <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm">Alex wants to connect</p>
                <p className="text-xs text-gray-400">3 days ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <button className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-md font-medium transition-colors">
          Find New Skills
        </button>
        <button className="bg-[#0A1428] border border-gray-700 hover:bg-[#0D1A30] text-white py-3 px-4 rounded-md font-medium transition-colors">
          Join Forum Discussion
        </button>
        <button className="bg-[#0A1428] border border-gray-700 hover:bg-[#0D1A30] text-white py-3 px-4 rounded-md font-medium transition-colors">
          Schedule Session
        </button>
        <button className="bg-[#0A1428] border border-gray-700 hover:bg-[#0D1A30] text-white py-3 px-4 rounded-md font-medium transition-colors">
          View Certificates
        </button>
      </div>
    </div>
  );
}