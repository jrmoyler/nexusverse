/**
 * Unit tests for /api/submissions route
 * Tests the submissions API endpoint for creating and fetching tool submissions
 */

import { NextRequest } from 'next/server';
import { prisma } from '@/lib/db';

// Fix: Mock next-auth before any imports to avoid jose ES module issues
jest.mock('next-auth', () => ({
  getServerSession: jest.fn(),
}));

jest.mock('next-auth/next', () => ({
  getServerSession: jest.fn(),
}));

jest.mock('@/lib/db', () => ({
  prisma: {
    user: {
      findUnique: jest.fn(),
    },
    submission: {
      create: jest.fn(),
      findMany: jest.fn(),
    },
  },
}));

// Import after mocks are set up
import { POST, GET } from '../route';
import { getServerSession } from 'next-auth';

describe('/api/submissions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST - Create Submission', () => {
    it('should create a submission when authenticated with valid data', async () => {
      // Arrange
      const mockSession = {
        user: { email: 'test@example.com', id: 'user-1' },
      };
      const mockUser = { id: 'user-1', email: 'test@example.com', name: 'Test User' };
      // Fix: Use ISO strings for dates since JSON serialization converts Date objects
      const mockSubmission = {
        id: 'sub-1',
        userId: 'user-1',
        toolName: 'Test Tool',
        url: 'https://test.com',
        description: 'Test description',
        category: 'Development',
        tags: ['test'],
        status: 'pending',
        createdAt: '2026-02-02T00:00:00.000Z',
        updatedAt: '2026-02-02T00:00:00.000Z',
      };

      (getServerSession as jest.Mock).mockResolvedValue(mockSession);
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (prisma.submission.create as jest.Mock).mockResolvedValue(mockSubmission);

      const requestBody = {
        toolName: 'Test Tool',
        url: 'https://test.com',
        description: 'Test description',
        category: 'Development',
        tags: ['test'],
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/submissions', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(201);
      expect(data.submission).toEqual(mockSubmission);
      expect(prisma.submission.create).toHaveBeenCalledWith({
        data: {
          userId: 'user-1',
          toolName: 'Test Tool',
          url: 'https://test.com',
          description: 'Test description',
          category: 'Development',
          tags: ['test'],
        },
      });
    });

    it('should return 401 when not authenticated', async () => {
      // Arrange
      (getServerSession as jest.Mock).mockResolvedValue(null);

      const requestBody = {
        toolName: 'Test Tool',
        url: 'https://test.com',
        description: 'Test description',
        category: 'Development',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/submissions', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(401);
      expect(data).toEqual({ error: 'Unauthorized' });
      expect(prisma.user.findUnique).not.toHaveBeenCalled();
    });

    it('should return 400 when required fields are missing', async () => {
      // Arrange
      const mockSession = {
        user: { email: 'test@example.com' },
      };
      (getServerSession as jest.Mock).mockResolvedValue(mockSession);

      const requestBody = {
        toolName: 'Test Tool',
        // Missing url, description, category
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/submissions', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(400);
      expect(data).toEqual({ error: 'All fields are required' });
    });

    it('should return 404 when user not found', async () => {
      // Arrange
      const mockSession = {
        user: { email: 'nonexistent@example.com' },
      };
      (getServerSession as jest.Mock).mockResolvedValue(mockSession);
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      const requestBody = {
        toolName: 'Test Tool',
        url: 'https://test.com',
        description: 'Test description',
        category: 'Development',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/submissions', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(404);
      expect(data).toEqual({ error: 'User not found' });
    });

    it('should handle tags as optional parameter', async () => {
      // Arrange
      const mockSession = {
        user: { email: 'test@example.com' },
      };
      const mockUser = { id: 'user-1', email: 'test@example.com' };
      const mockSubmission = { id: 'sub-1', userId: 'user-1', tags: [] };

      (getServerSession as jest.Mock).mockResolvedValue(mockSession);
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (prisma.submission.create as jest.Mock).mockResolvedValue(mockSubmission);

      const requestBody = {
        toolName: 'Test Tool',
        url: 'https://test.com',
        description: 'Test description',
        category: 'Development',
        // No tags provided
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/submissions', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      await POST(request);

      // Assert: Should default to empty array
      expect(prisma.submission.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          tags: [],
        }),
      });
    });

    it('should handle database errors gracefully', async () => {
      // Arrange
      const mockSession = {
        user: { email: 'test@example.com' },
      };
      (getServerSession as jest.Mock).mockResolvedValue(mockSession);
      (prisma.user.findUnique as jest.Mock).mockRejectedValue(new Error('Database error'));

      const requestBody = {
        toolName: 'Test Tool',
        url: 'https://test.com',
        description: 'Test description',
        category: 'Development',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/submissions', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Failed to submit tool' });
    });
  });

  describe('GET - Fetch User Submissions', () => {
    it('should fetch submissions for authenticated user', async () => {
      // Arrange
      const mockSession = {
        user: { email: 'test@example.com' },
      };
      const mockUser = { id: 'user-1', email: 'test@example.com' };
      // Fix: Use ISO strings for dates since JSON serialization converts Date objects
      const mockSubmissions = [
        {
          id: 'sub-1',
          userId: 'user-1',
          toolName: 'Tool 1',
          url: 'https://tool1.com',
          description: 'Description 1',
          category: 'Development',
          tags: ['tag1'],
          status: 'pending',
          createdAt: '2023-01-01T00:00:00.000Z',
          updatedAt: '2023-01-01T00:00:00.000Z',
        },
        {
          id: 'sub-2',
          userId: 'user-1',
          toolName: 'Tool 2',
          url: 'https://tool2.com',
          description: 'Description 2',
          category: 'Design',
          tags: ['tag2'],
          status: 'approved',
          createdAt: '2023-01-02T00:00:00.000Z',
          updatedAt: '2023-01-02T00:00:00.000Z',
        },
      ];

      (getServerSession as jest.Mock).mockResolvedValue(mockSession);
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (prisma.submission.findMany as jest.Mock).mockResolvedValue(mockSubmissions);

      // Act
      const request = new NextRequest('http://localhost:3000/api/submissions', {
        method: 'GET',
      });
      const response = await GET(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(200);
      expect(data.submissions).toEqual(mockSubmissions);
      expect(prisma.submission.findMany).toHaveBeenCalledWith({
        where: { userId: 'user-1' },
        orderBy: { createdAt: 'desc' },
      });
    });

    it('should return 401 when not authenticated', async () => {
      // Arrange
      (getServerSession as jest.Mock).mockResolvedValue(null);

      // Act
      const request = new NextRequest('http://localhost:3000/api/submissions', {
        method: 'GET',
      });
      const response = await GET(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(401);
      expect(data).toEqual({ error: 'Unauthorized' });
    });

    it('should return 404 when user not found', async () => {
      // Arrange
      const mockSession = {
        user: { email: 'nonexistent@example.com' },
      };
      (getServerSession as jest.Mock).mockResolvedValue(mockSession);
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);

      // Act
      const request = new NextRequest('http://localhost:3000/api/submissions', {
        method: 'GET',
      });
      const response = await GET(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(404);
      expect(data).toEqual({ error: 'User not found' });
    });

    it('should return empty array when user has no submissions', async () => {
      // Arrange
      const mockSession = {
        user: { email: 'test@example.com' },
      };
      const mockUser = { id: 'user-1', email: 'test@example.com' };

      (getServerSession as jest.Mock).mockResolvedValue(mockSession);
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(mockUser);
      (prisma.submission.findMany as jest.Mock).mockResolvedValue([]);

      // Act
      const request = new NextRequest('http://localhost:3000/api/submissions', {
        method: 'GET',
      });
      const response = await GET(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(200);
      expect(data.submissions).toEqual([]);
    });

    it('should handle database errors gracefully', async () => {
      // Arrange
      const mockSession = {
        user: { email: 'test@example.com' },
      };
      (getServerSession as jest.Mock).mockResolvedValue(mockSession);
      (prisma.user.findUnique as jest.Mock).mockRejectedValue(new Error('Database error'));

      // Act
      const request = new NextRequest('http://localhost:3000/api/submissions', {
        method: 'GET',
      });
      const response = await GET(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Failed to fetch submissions' });
    });
  });
});
