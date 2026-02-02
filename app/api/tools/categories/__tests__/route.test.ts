/**
 * Unit tests for /api/tools/categories route
 * Tests the categories API endpoint that returns distinct tool categories
 */

import { GET } from '../route';
import { prisma } from '@/lib/db';

jest.mock('@/lib/db', () => ({
  prisma: {
    tool: {
      findMany: jest.fn(),
    },
  },
}));

describe('/api/tools/categories', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET', () => {
    it('should fetch and return sorted categories', async () => {
      // Arrange: Mock categories in random order
      const mockCategories = [
        { category: 'Development' },
        { category: 'Design' },
        { category: 'Marketing' },
        { category: 'Analytics' },
      ];

      (prisma.tool.findMany as jest.Mock).mockResolvedValue(mockCategories);

      // Act
      const response = await GET();
      const data = await response.json();

      // Assert: Should be sorted alphabetically
      expect(response.status).toBe(200);
      expect(data.categories).toEqual(['Analytics', 'Design', 'Development', 'Marketing']);
      expect(prisma.tool.findMany).toHaveBeenCalledWith({
        distinct: ['category'],
        select: { category: true },
      });
    });

    it('should return empty array when no categories exist', async () => {
      // Arrange
      (prisma.tool.findMany as jest.Mock).mockResolvedValue([]);

      // Act
      const response = await GET();
      const data = await response.json();

      // Assert
      expect(response.status).toBe(200);
      expect(data.categories).toEqual([]);
    });

    it('should handle database errors gracefully', async () => {
      // Arrange: Mock database error
      (prisma.tool.findMany as jest.Mock).mockRejectedValue(new Error('Database error'));

      // Act
      const response = await GET();
      const data = await response.json();

      // Assert
      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Failed to fetch categories' });
    });

    it('should handle duplicate categories correctly', async () => {
      // Arrange: This shouldn't happen with distinct, but test handling
      const mockCategories = [
        { category: 'Development' },
        { category: 'Development' },
        { category: 'Design' },
      ];

      (prisma.tool.findMany as jest.Mock).mockResolvedValue(mockCategories);

      // Act
      const response = await GET();
      const data = await response.json();

      // Assert: Map extracts all, even duplicates, then sort
      expect(data.categories).toEqual(['Design', 'Development', 'Development']);
    });
  });
});
