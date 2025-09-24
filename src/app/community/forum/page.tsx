"use client";

import { useState } from "react";
import Link from "next/link";

type ForumThread = {
  id: string;
  title: string;
  author: {
    name: string;
    avatar: string;
  };
  timeAgo: string;
  replies: number;
  views: number;
  tags?: string[];
};

export default function CommunityForumPage() {
  const [searchQuery, setSearchQuery] = useState("");
  
  // Mock data for forum threads
  const threads: ForumThread[] = [
    {
      id: "1",
      title: "Best way to learn React Hooks in 2024?",
      author: {
        name: "Jane Doe",
        avatar: "JD",
      },
      timeAgo: "2 hours ago",
      replies: 22,
      views: 102,
      tags: ["react", "hooks"]
    },
    {
      id: "2",
      title: "How to center a div? The eternal question.",
      author: {
        name: "Sam Wilson",
        avatar: "SW",
      },
      timeAgo: "1 day ago",
      replies: 42,
      views: 156,
      tags: ["css", "html", "frontend"]
    },
    {
      id: "3",
      title: "Thoughts on the new Next.js App Router?",
      author: {
        name: "Alex Johnson",
        avatar: "AJ",
      },
      timeAgo: "3 days ago",
      replies: 15,
      views: 88,
      tags: ["nextjs", "react"]
    }
  ];

  const filteredThreads = threads.filter(thread => 
    thread.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="text-white min-h-screen">
      {/* Hero Section */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Community</span>{" "}
            <span className="text-blue-400">Forum</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Ask questions, share knowledge, and connect with peers.
          </p>
        </div>
      </section>

      {/* Forum Content */}
      <div className="max-w-4xl mx-auto px-4 pb-20">
        {/* Search and New Post */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              className="block w-full bg-[#0A1428] border border-gray-700 rounded-md py-3 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Search forum..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-md font-medium transition-colors flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Post
          </button>
        </div>

        {/* Thread List */}
        <div className="space-y-4">
          {filteredThreads.map((thread) => (
            <div key={thread.id} className="bg-[#0A1428] border border-gray-800 rounded-lg overflow-hidden">
              <div className="p-5">
                <div className="flex items-start">
                  <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 font-medium mr-4">
                    {thread.author.avatar}
                  </div>
                  <div className="flex-grow">
                    <Link href={`/community/forum/${thread.id}`} className="text-xl font-semibold hover:text-blue-400 transition-colors">
                      {thread.title}
                    </Link>
                    <div className="flex flex-wrap items-center mt-2 text-sm text-gray-400">
                      <span className="mr-4">{thread.author.name} • {thread.timeAgo}</span>
                      <div className="flex items-center mr-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                        {thread.replies}
                      </div>
                      <div className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        {thread.views}
                      </div>
                    </div>
                    {thread.tags && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {thread.tags.map((tag) => (
                          <span key={tag} className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex justify-center">
          <nav className="flex items-center space-x-2">
            <button className="px-3 py-2 rounded-md bg-[#0A1428] border border-gray-800 text-gray-400 hover:text-white transition-colors">
              Previous
            </button>
            <button className="px-3 py-2 rounded-md bg-blue-500 text-white font-medium">
              1
            </button>
            <button className="px-3 py-2 rounded-md bg-[#0A1428] border border-gray-800 text-gray-400 hover:text-white transition-colors">
              2
            </button>
            <button className="px-3 py-2 rounded-md bg-[#0A1428] border border-gray-800 text-gray-400 hover:text-white transition-colors">
              3
            </button>
            <button className="px-3 py-2 rounded-md bg-[#0A1428] border border-gray-800 text-gray-400 hover:text-white transition-colors">
              Next
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}