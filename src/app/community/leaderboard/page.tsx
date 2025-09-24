"use client";

export default function LeaderboardPage() {
  // Sample leaderboard data
  const leaderboardData = [
    { rank: 1, name: "Alex Johnson", points: 12450, badges: 15, streak: 45 },
    { rank: 2, name: "Maria Garcia", points: 11200, badges: 12, streak: 30 },
    { rank: 3, name: "David Kim", points: 10800, badges: 14, streak: 60 },
    { rank: 4, name: "Sarah Williams", points: 9500, badges: 10, streak: 25 },
    { rank: 5, name: "James Chen", points: 9200, badges: 11, streak: 15 },
    { rank: 6, name: "Emma Davis", points: 8800, badges: 9, streak: 20 },
    { rank: 7, name: "Michael Brown", points: 8500, badges: 8, streak: 12 },
    { rank: 8, name: "Sophia Martinez", points: 8200, badges: 7, streak: 18 },
    { rank: 9, name: "Daniel Wilson", points: 7900, badges: 9, streak: 10 },
    { rank: 10, name: "Olivia Taylor", points: 7600, badges: 6, streak: 8 },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Community Leaderboard</h1>
          <p className="text-xl text-gray-400">See how you rank among other learners</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Top 3 Users */}
          {leaderboardData.slice(0, 3).map((user, index) => (
            <div key={index} className={`bg-[#0A1428] border ${
              index === 0 
                ? "border-yellow-500/50" 
                : index === 1 
                  ? "border-gray-400/50" 
                  : "border-amber-600/50"
            } rounded-lg p-6 text-center`}>
              <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold ${
                index === 0 
                  ? "bg-yellow-500/20 text-yellow-400" 
                  : index === 1 
                    ? "bg-gray-400/20 text-gray-300" 
                    : "bg-amber-600/20 text-amber-500"
              }`}>
                {user.rank}
              </div>
              <h2 className="text-xl font-semibold mb-2">{user.name}</h2>
              <p className="text-2xl font-bold text-blue-400 mb-3">{user.points.toLocaleString()} pts</p>
              <div className="flex justify-center space-x-4 text-sm text-gray-400">
                <span>{user.badges} badges</span>
                <span>{user.streak} day streak</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold">Leaderboard</h2>
            <div className="flex space-x-2">
              <button className="bg-blue-500 text-white px-3 py-1 rounded-md text-sm">This Week</button>
              <button className="text-gray-400 hover:text-white px-3 py-1 rounded-md text-sm">This Month</button>
              <button className="text-gray-400 hover:text-white px-3 py-1 rounded-md text-sm">All Time</button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-gray-400 border-b border-gray-700">
                  <th className="pb-3 pl-4">Rank</th>
                  <th className="pb-3">User</th>
                  <th className="pb-3 text-right">Points</th>
                  <th className="pb-3 text-right">Badges</th>
                  <th className="pb-3 text-right pr-4">Streak</th>
                </tr>
              </thead>
              <tbody>
                {leaderboardData.map((user, index) => (
                  <tr key={index} className="border-b border-gray-700 hover:bg-[#060F1A] transition-colors">
                    <td className="py-4 pl-4">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm ${
                        user.rank <= 3 
                          ? user.rank === 1 
                            ? "bg-yellow-500/20 text-yellow-400" 
                            : user.rank === 2 
                              ? "bg-gray-400/20 text-gray-300" 
                              : "bg-amber-600/20 text-amber-500"
                          : "bg-blue-500/10 text-blue-400"
                      }`}>
                        {user.rank}
                      </span>
                    </td>
                    <td className="py-4 font-medium">{user.name}</td>
                    <td className="py-4 text-right font-bold text-blue-400">{user.points.toLocaleString()}</td>
                    <td className="py-4 text-right">{user.badges}</td>
                    <td className="py-4 text-right pr-4">{user.streak} days</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#0A1428] border border-gray-800 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-6">Your Stats</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#060F1A] border border-gray-700 rounded-lg p-4 text-center">
              <p className="text-gray-400 mb-2">Current Rank</p>
              <p className="text-3xl font-bold text-blue-400">#42</p>
            </div>
            
            <div className="bg-[#060F1A] border border-gray-700 rounded-lg p-4 text-center">
              <p className="text-gray-400 mb-2">Points</p>
              <p className="text-3xl font-bold text-blue-400">5,280</p>
            </div>
            
            <div className="bg-[#060F1A] border border-gray-700 rounded-lg p-4 text-center">
              <p className="text-gray-400 mb-2">Badges</p>
              <p className="text-3xl font-bold text-blue-400">7</p>
            </div>
            
            <div className="bg-[#060F1A] border border-gray-700 rounded-lg p-4 text-center">
              <p className="text-gray-400 mb-2">Current Streak</p>
              <p className="text-3xl font-bold text-blue-400">5 days</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}