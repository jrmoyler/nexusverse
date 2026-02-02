'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface ProductOfDayProps {
  tool: {
    id: string;
    name: string;
    url: string;
    description: string;
    category: string;
    logoUrl?: string | null;
    screenshotUrl?: string | null;
  } | null;
}

export function ProductOfDay({ tool }: ProductOfDayProps) {
  const [imageError, setImageError] = useState(false);

  if (!tool) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-blue-900/30 via-purple-900/30 to-pink-900/30 rounded-2xl p-6 mb-8 border border-purple-700/50"
    >
      <div className="flex items-center gap-2 mb-4">
        <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
        <h2 className="text-lg font-bold text-gray-100">Featured Tool of the Day</h2>
      </div>

      <Link href={tool.url} target="_blank" rel="noopener noreferrer">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Screenshot */}
          <div className="md:w-1/3 relative aspect-video bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
            {tool.screenshotUrl && !imageError ? (
              <Image
                src={tool.screenshotUrl}
                alt={`${tool.name} screenshot`}
                fill
                className="object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900/50 to-purple-900/50">
                <div className="text-6xl font-bold text-white opacity-30">
                  {tool.name.charAt(0)}
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="md:w-2/3">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-2xl font-bold text-gray-100">{tool.name}</h3>
              <ExternalLink className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </div>
            <p className="text-gray-300 mb-4">{tool.description}</p>
            <div className="inline-block px-3 py-1 bg-gray-800 text-purple-300 text-sm font-medium rounded-full border border-purple-700/50">
              {tool.category}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
