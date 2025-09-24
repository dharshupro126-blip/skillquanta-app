"use client";

import { useState, useEffect, useRef } from "react";

type Message = {
  id: string;
  sender: {
    id: string;
    name: string;
    avatar: string;
    isCurrentUser: boolean;
  };
  text: string;
  timestamp: Date;
};

type Contact = {
  id: string;
  name: string;
  avatar: string;
  status: "online" | "offline" | "away";
  lastMessage?: string;
  unreadCount?: number;
};

export default function ChatPage() {
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: "1",
      name: "Jane Doe",
      avatar: "JD",
      status: "online",
      lastMessage: "Thanks for the help with React!",
      unreadCount: 2
    },
    {
      id: "2",
      name: "Alex Johnson",
      avatar: "AJ",
      status: "online",
      lastMessage: "When are you free for a study session?",
    },
    {
      id: "3",
      name: "Sam Wilson",
      avatar: "SW",
      status: "away",
      lastMessage: "I'll check out that tutorial you sent.",
    },
    {
      id: "4",
      name: "Taylor Smith",
      avatar: "TS",
      status: "offline",
      lastMessage: "Let me know when you're available.",
    }
  ]);
  
  const [activeContact, setActiveContact] = useState<Contact | null>(contacts[0]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Generate mock messages when active contact changes
  useEffect(() => {
    if (activeContact) {
      const mockMessages: Message[] = [
        {
          id: "1",
          sender: {
            id: activeContact.id,
            name: activeContact.name,
            avatar: activeContact.avatar,
            isCurrentUser: false
          },
          text: "Hey there! How's your learning journey going?",
          timestamp: new Date(Date.now() - 3600000)
        },
        {
          id: "2",
          sender: {
            id: "current-user",
            name: "You",
            avatar: "ME",
            isCurrentUser: true
          },
          text: "It's going well! I'm making progress with the React course you recommended.",
          timestamp: new Date(Date.now() - 3500000)
        },
        {
          id: "3",
          sender: {
            id: activeContact.id,
            name: activeContact.name,
            avatar: activeContact.avatar,
            isCurrentUser: false
          },
          text: "That's great to hear! Let me know if you have any questions.",
          timestamp: new Date(Date.now() - 3400000)
        },
        {
          id: "4",
          sender: {
            id: "current-user",
            name: "You",
            avatar: "ME",
            isCurrentUser: true
          },
          text: "Actually, I'm struggling a bit with React hooks. Do you have any resources that might help?",
          timestamp: new Date(Date.now() - 3300000)
        },
        {
          id: "5",
          sender: {
            id: activeContact.id,
            name: activeContact.name,
            avatar: activeContact.avatar,
            isCurrentUser: false
          },
          text: activeContact.lastMessage || "Sure, I can help with that!",
          timestamp: new Date(Date.now() - 60000)
        }
      ];
      
      setMessages(mockMessages);
      
      // Mark messages as read
      setContacts(prevContacts => 
        prevContacts.map(contact => 
          contact.id === activeContact.id 
            ? { ...contact, unreadCount: 0 } 
            : contact
        )
      );
    }
  }, [activeContact]);

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (newMessage.trim() === "") return;
    
    const newMsg: Message = {
      id: Date.now().toString(),
      sender: {
        id: "current-user",
        name: "You",
        avatar: "ME",
        isCurrentUser: true
      },
      text: newMessage,
      timestamp: new Date()
    };
    
    setMessages([...messages, newMsg]);
    setNewMessage("");
    
    // Simulate response
    setIsTyping(true);
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        sender: {
          id: activeContact?.id || "",
          name: activeContact?.name || "",
          avatar: activeContact?.avatar || "",
          isCurrentUser: false
        },
        text: "Thanks for your message! I'll get back to you soon.",
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, response]);
      setIsTyping(false);
    }, 2000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="text-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Community Chat</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Contacts List */}
          <div className="md:col-span-1 bg-[#0A1428] border border-gray-800 rounded-lg overflow-hidden">
            <div className="p-4 border-b border-gray-800">
              <h2 className="text-xl font-semibold">Contacts</h2>
            </div>
            
            <div className="p-2">
              <div className="relative mb-4">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  className="block w-full bg-[#060F1A] border border-gray-700 rounded-md py-2 pl-10 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Search contacts..."
                />
              </div>
              
              <div className="space-y-1">
                {contacts.map(contact => (
                  <button
                    key={contact.id}
                    onClick={() => setActiveContact(contact)}
                    className={`w-full flex items-center p-3 rounded-md transition-colors ${
                      activeContact?.id === contact.id ? 'bg-blue-500/20' : 'hover:bg-[#060F1A]'
                    }`}
                  >
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-medium">
                        {contact.avatar}
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-[#0A1428] ${
                        contact.status === 'online' ? 'bg-green-500' : 
                        contact.status === 'away' ? 'bg-yellow-500' : 'bg-gray-500'
                      }`}></div>
                    </div>
                    
                    <div className="ml-3 flex-grow text-left">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{contact.name}</span>
                        {contact.unreadCount ? (
                          <span className="bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                            {contact.unreadCount}
                          </span>
                        ) : null}
                      </div>
                      {contact.lastMessage && (
                        <p className="text-sm text-gray-400 truncate">{contact.lastMessage}</p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Chat Area */}
          <div className="md:col-span-3 bg-[#0A1428] border border-gray-800 rounded-lg flex flex-col h-[600px]">
            {activeContact ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-800 flex items-center">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-medium">
                      {activeContact.avatar}
                    </div>
                    <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-[#0A1428] ${
                      activeContact.status === 'online' ? 'bg-green-500' : 
                      activeContact.status === 'away' ? 'bg-yellow-500' : 'bg-gray-500'
                    }`}></div>
                  </div>
                  
                  <div className="ml-3">
                    <h3 className="font-semibold">{activeContact.name}</h3>
                    <p className="text-xs text-gray-400">
                      {activeContact.status === 'online' ? 'Online' : 
                       activeContact.status === 'away' ? 'Away' : 'Offline'}
                    </p>
                  </div>
                </div>
                
                {/* Messages */}
                <div className="flex-grow p-4 overflow-y-auto">
                  <div className="space-y-4">
                    {messages.map(message => (
                      <div 
                        key={message.id} 
                        className={`flex ${message.sender.isCurrentUser ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[70%] ${message.sender.isCurrentUser ? 'order-2' : 'order-1'}`}>
                          {!message.sender.isCurrentUser && (
                            <div className="flex items-center mb-1">
                              <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-medium mr-2">
                                {message.sender.avatar}
                              </div>
                              <span className="text-sm font-medium">{message.sender.name}</span>
                            </div>
                          )}
                          
                          <div className={`p-3 rounded-lg ${
                            message.sender.isCurrentUser 
                              ? 'bg-blue-500 text-white rounded-tr-none' 
                              : 'bg-[#060F1A] text-white rounded-tl-none'
                          }`}>
                            <p>{message.text}</p>
                            <p className={`text-xs mt-1 ${
                              message.sender.isCurrentUser ? 'text-blue-100' : 'text-gray-400'
                            }`}>
                              {formatTime(message.timestamp)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="max-w-[70%]">
                          <div className="flex items-center mb-1">
                            <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-medium mr-2">
                              {activeContact.avatar}
                            </div>
                            <span className="text-sm font-medium">{activeContact.name}</span>
                          </div>
                          
                          <div className="p-3 rounded-lg bg-[#060F1A] text-white rounded-tl-none">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div ref={messagesEndRef} />
                  </div>
                </div>
                
                {/* Message Input */}
                <div className="p-4 border-t border-gray-800">
                  <form onSubmit={handleSendMessage} className="flex items-center">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      className="flex-grow bg-[#060F1A] border border-gray-700 rounded-l-md py-2 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Type a message..."
                    />
                    <button
                      type="submit"
                      className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-r-md transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-grow flex items-center justify-center">
                <p className="text-gray-400">Select a contact to start chatting</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}