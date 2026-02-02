'use client';

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { BarChart3, TrendingUp, Layers, Star, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface Stats {
  totalTools: number;
  totalCategories: number;
  topCategories: { category: string; count: number }[];
  recentTools: { name: string; category: string; createdAt: string }[];
}

export default function AnalyticsPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching analytics data
    fetch('/api/tools?limit=1000')
      .then((res) => res.json())
      .then((data) => {
        const tools = data?.tools ?? [];
        
        // Calculate category counts
        const categoryCounts: Record<string, number> = {};
        tools.forEach((tool: any) => {
          categoryCounts[tool.category] = (categoryCounts[tool.category] || 0) + 1;
        });

        const topCategories = Object.entries(categoryCounts)
          .map(([category, count]) => ({ category, count: count as number }))
          .sort((a, b) => b.count - a.count)
          .slice(0, 10);

        const recentTools = tools
          .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
          .slice(0, 5)
          .map((tool: any) => ({
            name: tool.name,
            category: tool.category,
            createdAt: tool.createdAt,
          }));

        setStats({
          totalTools: tools.length,
          totalCategories: Object.keys(categoryCounts).length,
          topCategories,
          recentTools,
        });
      })
      .catch((error) => {
        console.error('Failed to fetch analytics:', error);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Platform Analytics
          </h1>
          <p className="text-gray-400 text-lg">
            Insights into our AI tools directory
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
          </div>
        ) : stats ? (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-800"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">Total Tools</p>
                    <p className="text-3xl font-bold text-gray-100 mt-2">{stats.totalTools}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-800"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">Categories</p>
                    <p className="text-3xl font-bold text-gray-100 mt-2">{stats.totalCategories}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Layers className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-800"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium">Active Users</p>
                    <p className="text-3xl font-bold text-gray-100 mt-2">1,234</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Top Categories */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-800"
              >
                <h2 className="text-xl font-bold text-gray-100 mb-6 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  Top Categories
                </h2>
                <div className="space-y-4">
                  {stats.topCategories.map((cat, index) => (
                    <div key={cat.category} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-bold text-gray-400 w-6">{index + 1}</span>
                        <span className="text-gray-300 font-medium">{cat.category}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
                            style={{ width: `${(cat.count / stats.totalTools) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-400 w-8 text-right">{cat.count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Recent Tools */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-gray-900 rounded-xl shadow-lg p-6 border border-gray-800"
              >
                <h2 className="text-xl font-bold text-gray-100 mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  Recently Added
                </h2>
                <div className="space-y-4">
                  {stats.recentTools.map((tool, index) => (
                    <div key={index} className="border-b border-gray-100 last:border-0 pb-3 last:pb-0">
                      <p className="font-medium text-gray-100">{tool.name}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-purple-600 bg-purple-900/30 px-2 py-1 rounded-full">
                          {tool.category}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(tool.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Failed to load analytics data</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}