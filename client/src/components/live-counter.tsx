import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

export function LiveCounter() {
  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const [displayCount, setDisplayCount] = useState(247);

  useEffect(() => {
    if (stats?.totalRegistrations) {
      // Add some variance for FOMO effect while keeping it realistic
      const variance = Math.floor(Math.random() * 5);
      setDisplayCount(stats.totalRegistrations + variance);
    }
  }, [stats]);

  return (
    <div className="bg-white text-dark px-4 py-2 rounded-lg shadow-lg">
      <p className="text-sm font-semibold">Live Enrollments</p>
      <p className="text-2xl font-bold text-primary">{displayCount}</p>
    </div>
  );
}

export function RecentActivity() {
  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
    refetchInterval: 15000, // Refresh every 15 seconds
  });

  const formatTimeAgo = (date: string | Date) => {
    const now = new Date();
    const past = new Date(date);
    const diffInMinutes = Math.floor((now.getTime() - past.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
    return `${Math.floor(diffInMinutes / 60)}h ago`;
  };

  if (!stats?.recentRegistrations) {
    return (
      <div className="space-y-3 max-h-48 overflow-hidden">
        <div className="flex items-center justify-between bg-white p-3 rounded shadow-sm">
          <span className="text-gray-700">Loading recent activity...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-48 overflow-hidden">
      {stats.recentRegistrations.map((registration: any, index: number) => (
        <div key={index} className="flex items-center justify-between bg-white p-3 rounded shadow-sm">
          <span className="text-gray-700">
            {registration.fullName.split(' ')[0]} just enrolled
          </span>
          <span className="text-sm text-gray-500">
            {formatTimeAgo(registration.registeredAt)}
          </span>
        </div>
      ))}
    </div>
  );
}

export function StatsDisplay() {
  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
    refetchInterval: 30000,
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between bg-red-50 p-3 rounded border-l-4 border-red-500">
        <span className="text-red-700 font-semibold">Seats Left:</span>
        <span className="text-red-600 font-bold">
          {stats?.seatsLeft || 17}
        </span>
      </div>
      <div className="flex items-center justify-between bg-green-50 p-3 rounded border-l-4 border-accent">
        <span className="text-green-700 font-semibold">Total Enrolled:</span>
        <span className="text-accent font-bold">
          {stats?.totalRegistrations || 0}
        </span>
      </div>
    </div>
  );
}
