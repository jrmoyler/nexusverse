/**
 * Unit tests for /api/tools/featured route
 * Tests the featured tool API endpoint that returns a random tool
 */

import { GET } from '../route';
import { prisma } from '@/lib/db';

jest.mock('@/lib/db', () => ({
  prisma: {
    tool: {
      count: jest.fn(),
      findFirst: jest.fn(),
    },
  },
}));

// Mock Math.random for predictable testing
const mockMathRandom = jest.spyOn(Math, 'random');

describe('/api/tools/featured', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterAll(() => {
    mockMathRandom.mockRestore();
  });

  describe('GET', () => {
    it('should fetch a random featured tool', async () => {
      // Arrange
      // Fix: Use ISO strings for dates since JSON serialization converts Date objects
      const mockTool = {
        id: '1',
        name: 'Featured Tool',
        url: 'https://featured.com',
        description: 'A featured tool',
        category: 'Development',
        logoUrl: null,
        screenshotUrl: null,
        tags: ['featured'],
        popularityScore: 100,
        featured: true,
        createdAt: '2026-02-02T00:00:00.000Z',
        updatedAt: '2026-02-02T00:00:00.000Z',
      };

      (prisma.tool.count as jest.Mock).mockResolvedValue(10);
      (prisma.tool.findFirst as jest.Mock).mockResolvedValue(mockTool);
      mockMathRandom.mockReturnValue(0.5); // Will give skip = 5

      // Act
      const response = await GET();
      const data = await response.json();

      // Assert
      expect(response.status).toBe(200);
      expect(data.tool).toEqual(mockTool);
      expect(prisma.tool.count).toHaveBeenCalled();
      expect(prisma.tool.findFirst).toHaveBeenCalledWith({
        skip: 5, // Math.floor(0.5 * 10)
        take: 1,
      });
    });

    it('should handle when no tools exist', async () => {
      // Arrange
      (prisma.tool.count as jest.Mock).mockResolvedValue(0);
      (prisma.tool.findFirst as jest.Mock).mockResolvedValue(null);
      mockMathRandom.mockReturnValue(0.5);

      // Act
      const response = await GET();
      const data = await response.json();

      // Assert
      expect(response.status).toBe(200);
      expect(data.tool).toBeNull();
      expect(prisma.tool.findFirst).toHaveBeenCalledWith({
        skip: 0, // Math.floor(0.5 * 0)
        take: 1,
      });
    });

    it('should handle edge case: only one tool', async () => {
      // Arrange
      // Fix: Use ISO strings for dates since JSON serialization converts Date objects
      const mockTool = {
        id: '1',
        name: 'Only Tool',
        url: 'https://only.com',
        description: 'The only tool',
        category: 'Development',
        logoUrl: null,
        screenshotUrl: null,
        tags: [],
        popularityScore: 50,
        featured: false,
        createdAt: '2026-02-02T00:00:00.000Z',
        updatedAt: '2026-02-02T00:00:00.000Z',
      };

      (prisma.tool.count as jest.Mock).mockResolvedValue(1);
      (prisma.tool.findFirst as jest.Mock).mockResolvedValue(mockTool);
      mockMathRandom.mockReturnValue(0.99); // Close to 1

      // Act
      const response = await GET();
      const data = await response.json();

      // Assert
      expect(response.status).toBe(200);
      expect(data.tool).toEqual(mockTool);
      expect(prisma.tool.findFirst).toHaveBeenCalledWith({
        skip: 0, // Math.floor(0.99 * 1) = 0
        take: 1,
      });
    });

    it('should handle database errors gracefully', async () => {
      // Arrange
      (prisma.tool.count as jest.Mock).mockRejectedValue(new Error('Database error'));

      // Act
      const response = await GET();
      const data = await response.json();

      // Assert
      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Failed to fetch featured tool' });
    });

    it('should use different random values', async () => {
      // Arrange
      (prisma.tool.count as jest.Mock).mockResolvedValue(100);
      (prisma.tool.findFirst as jest.Mock).mockResolvedValue({
        id: '1',
        name: 'Tool',
      });

      // Test with different random values
      mockMathRandom.mockReturnValue(0);
      await GET();
      expect(prisma.tool.findFirst).toHaveBeenLastCalledWith({
        skip: 0,
        take: 1,
      });

      mockMathRandom.mockReturnValue(0.99);
      await GET();
      expect(prisma.tool.findFirst).toHaveBeenLastCalledWith({
        skip: 99,
        take: 1,
      });
    });
  });
});
