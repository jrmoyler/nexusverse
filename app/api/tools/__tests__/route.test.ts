/**
 * Unit tests for /api/tools route
 * Tests the main tools API endpoint that fetches tools with pagination, filtering, and sorting
 */

import { NextRequest } from 'next/server';
import { GET } from '../route';
import { prisma } from '@/lib/db';

// Mock the Prisma client
jest.mock('@/lib/db', () => ({
  prisma: {
    tool: {
      findMany: jest.fn(),
      count: jest.fn(),
    },
  },
}));

describe('/api/tools', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET', () => {
    it('should fetch tools with default pagination', async () => {
      // Arrange: Set up mock data
      // Fix: Use ISO strings for dates since JSON serialization converts Date objects to strings
      const mockTools = [
        {
          id: '1',
          name: 'Tool 1',
          url: 'https://tool1.com',
          description: 'Description 1',
          category: 'Development',
          logoUrl: null,
          screenshotUrl: null,
          tags: ['tag1'],
          popularityScore: 100,
          featured: false,
          createdAt: '2026-02-02T00:00:00.000Z',
          updatedAt: '2026-02-02T00:00:00.000Z',
        },
      ];

      (prisma.tool.findMany as jest.Mock).mockResolvedValue(mockTools);
      (prisma.tool.count as jest.Mock).mockResolvedValue(1);

      // Act: Create request and call the API
      const url = new URL('http://localhost:3000/api/tools');
      const request = new NextRequest(url);
      const response = await GET(request);
      const data = await response.json();

      // Assert: Verify the response
      expect(response.status).toBe(200);
      expect(data.tools).toEqual(mockTools);
      expect(data.pagination).toEqual({
        page: 1,
        limit: 24,
        total: 1,
        totalPages: 1,
      });
      expect(prisma.tool.findMany).toHaveBeenCalledWith({
        where: {},
        orderBy: { popularityScore: 'desc' },
        skip: 0,
        take: 24,
      });
    });

    it('should handle pagination parameters', async () => {
      // Arrange
      (prisma.tool.findMany as jest.Mock).mockResolvedValue([]);
      (prisma.tool.count as jest.Mock).mockResolvedValue(50);

      // Act: Request page 2 with limit 10
      const url = new URL('http://localhost:3000/api/tools?page=2&limit=10');
      const request = new NextRequest(url);
      const response = await GET(request);
      const data = await response.json();

      // Assert: Verify pagination calculation
      expect(prisma.tool.findMany).toHaveBeenCalledWith({
        where: {},
        orderBy: { popularityScore: 'desc' },
        skip: 10, // (page 2 - 1) * 10
        take: 10,
      });
      expect(data.pagination.totalPages).toBe(5); // 50 / 10
    });

    it('should filter by category', async () => {
      // Arrange
      (prisma.tool.findMany as jest.Mock).mockResolvedValue([]);
      (prisma.tool.count as jest.Mock).mockResolvedValue(0);

      // Act: Filter by Development category
      const url = new URL('http://localhost:3000/api/tools?category=Development');
      const request = new NextRequest(url);
      await GET(request);

      // Assert: Verify category filter is applied
      expect(prisma.tool.findMany).toHaveBeenCalledWith({
        where: { category: 'Development' },
        orderBy: { popularityScore: 'desc' },
        skip: 0,
        take: 24,
      });
    });

    it('should not filter when category is "All"', async () => {
      // Arrange
      (prisma.tool.findMany as jest.Mock).mockResolvedValue([]);
      (prisma.tool.count as jest.Mock).mockResolvedValue(0);

      // Act: Use "All" category
      const url = new URL('http://localhost:3000/api/tools?category=All');
      const request = new NextRequest(url);
      await GET(request);

      // Assert: Verify no category filter is applied
      expect(prisma.tool.findMany).toHaveBeenCalledWith({
        where: {},
        orderBy: { popularityScore: 'desc' },
        skip: 0,
        take: 24,
      });
    });

    it('should filter by search term', async () => {
      // Arrange
      (prisma.tool.findMany as jest.Mock).mockResolvedValue([]);
      (prisma.tool.count as jest.Mock).mockResolvedValue(0);

      // Act: Search for "react"
      const url = new URL('http://localhost:3000/api/tools?search=react');
      const request = new NextRequest(url);
      await GET(request);

      // Assert: Verify search filter with OR conditions
      expect(prisma.tool.findMany).toHaveBeenCalledWith({
        where: {
          OR: [
            { name: { contains: 'react', mode: 'insensitive' } },
            { description: { contains: 'react', mode: 'insensitive' } },
            { tags: { hasSome: ['react'] } },
          ],
        },
        orderBy: { popularityScore: 'desc' },
        skip: 0,
        take: 24,
      });
    });

    it('should sort by newest', async () => {
      // Arrange
      (prisma.tool.findMany as jest.Mock).mockResolvedValue([]);
      (prisma.tool.count as jest.Mock).mockResolvedValue(0);

      // Act: Sort by newest
      const url = new URL('http://localhost:3000/api/tools?sort=newest');
      const request = new NextRequest(url);
      await GET(request);

      // Assert: Verify createdAt descending order
      expect(prisma.tool.findMany).toHaveBeenCalledWith({
        where: {},
        orderBy: { createdAt: 'desc' },
        skip: 0,
        take: 24,
      });
    });

    it('should sort by name', async () => {
      // Arrange
      (prisma.tool.findMany as jest.Mock).mockResolvedValue([]);
      (prisma.tool.count as jest.Mock).mockResolvedValue(0);

      // Act: Sort by name
      const url = new URL('http://localhost:3000/api/tools?sort=name');
      const request = new NextRequest(url);
      await GET(request);

      // Assert: Verify name ascending order
      expect(prisma.tool.findMany).toHaveBeenCalledWith({
        where: {},
        orderBy: { name: 'asc' },
        skip: 0,
        take: 24,
      });
    });

    it('should handle database errors gracefully', async () => {
      // Arrange: Mock database error
      (prisma.tool.findMany as jest.Mock).mockRejectedValue(new Error('Database connection failed'));

      // Act: Make request
      const url = new URL('http://localhost:3000/api/tools');
      const request = new NextRequest(url);
      const response = await GET(request);
      const data = await response.json();

      // Assert: Verify error response
      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Failed to fetch tools' });
    });

    it('should handle edge case: invalid page number', async () => {
      // Arrange
      (prisma.tool.findMany as jest.Mock).mockResolvedValue([]);
      (prisma.tool.count as jest.Mock).mockResolvedValue(0);

      // Act: Use invalid page (should default to 1 after fix)
      const url = new URL('http://localhost:3000/api/tools?page=invalid');
      const request = new NextRequest(url);
      await GET(request);

      // Assert: Fix - After our API fix, invalid page numbers default to 1
      expect(prisma.tool.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          skip: 0, // Defaults to page 1 (skip = 0)
        })
      );
    });

    it('should handle edge case: negative page number', async () => {
      // Arrange
      (prisma.tool.findMany as jest.Mock).mockResolvedValue([]);
      (prisma.tool.count as jest.Mock).mockResolvedValue(0);

      // Act: Use negative page
      const url = new URL('http://localhost:3000/api/tools?page=-1');
      const request = new NextRequest(url);
      await GET(request);

      // Assert: Fix - After our API fix, negative page numbers default to 1
      const callArgs = (prisma.tool.findMany as jest.Mock).mock.calls[0][0];
      expect(callArgs.skip).toBe(0); // Should default to page 1 (skip = 0)
    });

    it('should combine category and search filters', async () => {
      // Arrange
      (prisma.tool.findMany as jest.Mock).mockResolvedValue([]);
      (prisma.tool.count as jest.Mock).mockResolvedValue(0);

      // Act: Apply both filters
      const url = new URL('http://localhost:3000/api/tools?category=Development&search=react');
      const request = new NextRequest(url);
      await GET(request);

      // Assert: Verify both filters are applied
      expect(prisma.tool.findMany).toHaveBeenCalledWith({
        where: {
          category: 'Development',
          OR: [
            { name: { contains: 'react', mode: 'insensitive' } },
            { description: { contains: 'react', mode: 'insensitive' } },
            { tags: { hasSome: ['react'] } },
          ],
        },
        orderBy: { popularityScore: 'desc' },
        skip: 0,
        take: 24,
      });
    });
  });
});
