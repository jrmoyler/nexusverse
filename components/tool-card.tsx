'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface ToolCardProps {
  tool: {
    id: string;
    name: string;
    url: string;
    description: string;
    category: string;
    logoUrl?: string | null;
    tags: string[];
  };
}

export function ToolCard({ tool }: ToolCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(139, 92, 246, 0.3)' }}
      className="bg-gray-800 rounded-lg border border-gray-700 p-4 transition-all hover:border-purple-500"
    >
      <Link href={tool.url} target="_blank" rel="noopener noreferrer" className="block">
        <div className="flex items-start gap-4">
          {/* Logo */}
          <div className="flex-shrink-0 w-12 h-12 relative bg-gray-700 rounded-lg overflow-hidden">
            {tool.logoUrl && !imageError ? (
              <Image
                src={tool.logoUrl}
                alt={`${tool.name} logo`}
                fill
                className="object-contain p-1"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-lg">
                {tool.name.charAt(0)}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-gray-100 text-lg truncate">{tool.name}</h3>
              <ExternalLink className="w-4 h-4 text-gray-400 flex-shrink-0 mt-1" />
            </div>
            <p className="text-sm text-gray-400 line-clamp-2 mb-3">{tool.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-blue-900/50 text-blue-300 text-xs rounded-full font-medium">
                {tool.category}
              </span>
              {tool.tags?.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 bg-purple-900/50 text-purple-300 text-xs rounded-full font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
