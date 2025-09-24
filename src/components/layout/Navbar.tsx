"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  const [learnOpen, setLearnOpen] = useState(false);
  const router = useRouter();
  const { user, logout } = useAuth();

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleCommunity = () => setCommunityOpen(!communityOpen);
  const toggleLearn = () => setLearnOpen(!learnOpen);

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <nav className="bg-[#050A18] text-white py-4 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 bg-blue-500 rounded-full opacity-20"></div>
            <span className="absolute inset-0 flex items-center justify-center text-2xl font-bold">SQ</span>
          </div>
          <span className="text-xl font-bold">SkillQuanta</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/" className="hover:text-blue-400 transition-colors">
            HOME
          </Link>
          <Link href="/about" className="hover:text-blue-400 transition-colors">
            ABOUT
          </Link>
          <Link href="/contact" className="hover:text-blue-400 transition-colors">
            CONTACT
          </Link>
          
          {/* Community Dropdown */}
          <div className="relative group">
            <button 
              className="flex items-center hover:text-blue-400 transition-colors"
              onClick={() => {
                toggleCommunity();
                if (learnOpen) setLearnOpen(false);
              }}
            >
              COMMUNITY
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            
            {communityOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-[#0F172A] rounded-md shadow-lg py-1 z-10">
                <Link href="/community/forum" className="block px-4 py-2 hover:bg-blue-600 transition-colors">
                  Forum
                </Link>
                <Link href="/community/leaderboard" className="block px-4 py-2 hover:bg-blue-600 transition-colors">
                  Leaderboard
                </Link>
                <Link href="/community/chat" className="block px-4 py-2 hover:bg-blue-600 transition-colors">
                  Chat
                </Link>
              </div>
            )}
          </div>
          
          {/* Learn Dropdown */}
          <div className="relative group">
            <button 
              className="flex items-center hover:text-blue-400 transition-colors"
              onClick={() => {
                toggleLearn();
                if (communityOpen) setCommunityOpen(false);
              }}
            >
              LEARN
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>
            
            {learnOpen && (
              <div className="absolute left-0 mt-2 w-48 bg-[#0F172A] rounded-md shadow-lg py-1 z-10">
                <Link href="/learn/skill-matcher" className="block px-4 py-2 hover:bg-blue-600 transition-colors">
                  Skill Matcher
                </Link>
                <Link href="/learn/path" className="block px-4 py-2 hover:bg-blue-600 transition-colors">
                  Learning Path
                </Link>
                <Link href="/learn/scheduler" className="block px-4 py-2 hover:bg-blue-600 transition-colors">
                  Scheduler
                </Link>
                <Link href="/learn/certificate" className="block px-4 py-2 hover:bg-blue-600 transition-colors">
                  Certificate
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <>
              <Link href="/dashboard" className="text-white hover:text-blue-400 transition-colors">
                Dashboard
              </Link>
              <button 
                onClick={handleLogout}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-white hover:text-blue-400 transition-colors">
                Login
              </Link>
              <Link 
                href="/signup" 
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden" onClick={toggleMenu}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-[#0F172A] rounded-lg p-4">
          <div className="flex flex-col space-y-4">
            <Link href="/" className="hover:text-blue-400 transition-colors" onClick={toggleMenu}>
              HOME
            </Link>
            <Link href="/about" className="hover:text-blue-400 transition-colors" onClick={toggleMenu}>
              ABOUT
            </Link>
            <Link href="/contact" className="hover:text-blue-400 transition-colors" onClick={toggleMenu}>
              CONTACT
            </Link>
            
            {/* Mobile Community Dropdown */}
            <div>
              <button 
                className="flex items-center hover:text-blue-400 transition-colors w-full text-left"
                onClick={toggleCommunity}
              >
                COMMUNITY
                <svg className={`w-4 h-4 ml-1 transform ${communityOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              
              {communityOpen && (
                <div className="pl-4 mt-2 space-y-2">
                  <Link href="/community/forum" className="block hover:text-blue-400 transition-colors" onClick={toggleMenu}>
                    Forum
                  </Link>
                  <Link href="/community/leaderboard" className="block hover:text-blue-400 transition-colors" onClick={toggleMenu}>
                    Leaderboard
                  </Link>
                  <Link href="/community/chat" className="block hover:text-blue-400 transition-colors" onClick={toggleMenu}>
                    Chat
                  </Link>
                </div>
              )}
            </div>
            
            {/* Mobile Learn Dropdown */}
            <div>
              <button 
                className="flex items-center hover:text-blue-400 transition-colors w-full text-left"
                onClick={toggleLearn}
              >
                LEARN
                <svg className={`w-4 h-4 ml-1 transform ${learnOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>
              
              {learnOpen && (
                <div className="pl-4 mt-2 space-y-2">
                  <Link href="/learn/skill-matcher" className="block hover:text-blue-400 transition-colors" onClick={toggleMenu}>
                    Skill Matcher
                  </Link>
                  <Link href="/learn/path" className="block hover:text-blue-400 transition-colors" onClick={toggleMenu}>
                    Learning Path
                  </Link>
                  <Link href="/learn/scheduler" className="block hover:text-blue-400 transition-colors" onClick={toggleMenu}>
                    Scheduler
                  </Link>
                  <Link href="/learn/certificate" className="block hover:text-blue-400 transition-colors" onClick={toggleMenu}>
                    Certificate
                  </Link>
                </div>
              )}
            </div>

            <div className="pt-4 flex flex-col space-y-2">
              {user ? (
                <>
                  <Link href="/dashboard" className="text-white hover:text-blue-400 transition-colors" onClick={toggleMenu}>
                    Dashboard
                  </Link>
                  <button 
                    onClick={() => {
                      handleLogout();
                      toggleMenu();
                    }}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors text-center"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-white hover:text-blue-400 transition-colors" onClick={toggleMenu}>
                    Login
                  </Link>
                  <Link 
                    href="/signup" 
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors text-center"
                    onClick={toggleMenu}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;