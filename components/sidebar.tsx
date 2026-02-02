'use client';

import { useState } from 'react';
import { ChevronRight, Grid3x3 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function Sidebar({ categories, activeCategory, onCategoryChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        'bg-gray-900 border-r border-gray-800 transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      <div className="p-4">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="mb-4 p-2 hover:bg-gray-800 rounded-lg transition-colors w-full flex items-center justify-between"
        >
          {!collapsed && <span className="text-sm font-semibold text-gray-300">Categories</span>}
          <ChevronRight className={cn('w-4 h-4 transition-transform text-gray-400', !collapsed && 'rotate-180')} />
        </button>

        <div className="space-y-1">
          <button
            onClick={() => onCategoryChange('All')}
            className={cn(
              'w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center gap-2',
              activeCategory === 'All'
                ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 text-blue-300 font-medium border border-blue-700/50'
                : 'text-gray-300 hover:bg-gray-800'
            )}
          >
            <Grid3x3 className="w-4 h-4 flex-shrink-0" />
            {!collapsed && <span className="truncate">All Tools</span>}
          </button>

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={cn(
                'w-full text-left px-3 py-2 rounded-lg transition-colors',
                activeCategory === category
                  ? 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 text-blue-300 font-medium border border-blue-700/50'
                  : 'text-gray-300 hover:bg-gray-800'
              )}
              title={category}
            >
              {!collapsed ? (
                <span className="truncate block">{category}</span>
              ) : (
                <span className="text-xs">{category.substring(0, 2)}</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
