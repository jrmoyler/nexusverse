'use client';

import { useState, useEffect, useCallback } from 'react';
import { Navbar } from '@/components/navbar';
import { Sidebar } from '@/components/sidebar';
import { SearchBar } from '@/components/search-bar';
import { ProductOfDay } from '@/components/product-of-day';
import { ToolCard } from '@/components/tool-card';
import { Pagination } from '@/components/pagination';
import { Footer } from '@/components/footer';
import { Loader2, SlidersHorizontal } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface Tool {
  id: string;
  name: string;
  url: string;
  description: string;
  category: string;
  logoUrl?: string | null;
  screenshotUrl?: string | null;
  tags: string[];
}

export function HomeClient() {
  const [tools, setTools] = useState<Tool[]>([]);
  const [featuredTool, setFeaturedTool] = useState<Tool | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popularity');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  // Fetch categories
  useEffect(() => {
    fetch('/api/tools/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data?.categories ?? []))
      .catch((error) => console.error('Failed to fetch categories:', error));
  }, []);

  // Fetch featured tool
  useEffect(() => {
    fetch('/api/tools/featured')
      .then((res) => res.json())
      .then((data) => setFeaturedTool(data?.tool ?? null))
      .catch((error) => console.error('Failed to fetch featured tool:', error));
  }, []);

  // Fetch tools
  const fetchTools = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams({
      page: currentPage.toString(),
      limit: '24',
      sort: sortBy,
    });

    if (activeCategory !== 'All') {
      params.append('category', activeCategory);
    }
    if (searchQuery) {
      params.append('search', searchQuery);
    }

    fetch(`/api/tools?${params}`)
      .then((res) => res.json())
      .then((data) => {
        setTools(data?.tools ?? []);
        setTotalPages(data?.pagination?.totalPages ?? 1);
      })
      .catch((error) => {
        console.error('Failed to fetch tools:', error);
        setTools([]);
      })
      .finally(() => setLoading(false));
  }, [currentPage, activeCategory, searchQuery, sortBy]);

  useEffect(() => {
    fetchTools();
  }, [fetchTools]);

  // Reset to page 1 when filters change
  useEffect(() => {
    if (currentPage !== 1) {
      setCurrentPage(1);
    }
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />

      <div className="flex">
        {/* Sidebar */}
        <div className="hidden lg:block flex-shrink-0">
          <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
            <Sidebar
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Discover the Best AI Tools
            </h1>
            <p className="text-gray-400 text-lg">
              Explore our curated collection of 150+ cutting-edge AI tools for every need
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>

          {/* Product of the Day */}
          <ProductOfDay tool={featuredTool} />

          {/* Controls */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-gray-400" />
              <span className="text-gray-300 font-medium">
                {activeCategory === 'All' ? 'All Categories' : activeCategory}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[160px] bg-gray-800 border-gray-700 text-gray-300">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-800 border-gray-700">
                  <SelectItem value="popularity" className="text-gray-300 hover:bg-gray-700">Popularity</SelectItem>
                  <SelectItem value="newest" className="text-gray-300 hover:bg-gray-700">Newest</SelectItem>
                  <SelectItem value="name" className="text-gray-300 hover:bg-gray-700">A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Tools Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-purple-400" />
            </div>
          ) : tools.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No tools found. Try adjusting your filters.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>

              {/* Pagination */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </main>
      </div>

      <Footer />
    </div>
  );
}