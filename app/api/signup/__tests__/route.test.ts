/**
 * Unit tests for /api/signup route
 * Tests user registration functionality including password hashing
 */

import { NextRequest } from 'next/server';
import { POST } from '../route';
import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';

jest.mock('@/lib/db', () => ({
  prisma: {
    user: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  },
}));

jest.mock('bcryptjs');

describe('/api/signup', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST - User Registration', () => {
    it('should create a new user with hashed password', async () => {
      // Arrange
      const mockHashedPassword = 'hashed_password_123';
      const mockUser = {
        id: 'user-1',
        email: 'newuser@example.com',
        name: 'New User',
        password: mockHashedPassword,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null); // User doesn't exist
      (bcrypt.hash as jest.Mock).mockResolvedValue(mockHashedPassword);
      (prisma.user.create as jest.Mock).mockResolvedValue(mockUser);

      const requestBody = {
        email: 'newuser@example.com',
        password: 'SecurePassword123!',
        name: 'New User',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/signup', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(201);
      expect(data.user).toEqual({
        id: 'user-1',
        email: 'newuser@example.com',
        name: 'New User',
      });
      expect(bcrypt.hash).toHaveBeenCalledWith('SecurePassword123!', 10);
      expect(prisma.user.create).toHaveBeenCalledWith({
        data: {
          email: 'newuser@example.com',
          password: mockHashedPassword,
          name: 'New User',
        },
      });
    });

    it('should create user with default name if not provided', async () => {
      // Arrange
      const mockHashedPassword = 'hashed_password_123';
      const mockUser = {
        id: 'user-1',
        email: 'newuser@example.com',
        name: 'newuser',
        password: mockHashedPassword,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);
      (bcrypt.hash as jest.Mock).mockResolvedValue(mockHashedPassword);
      (prisma.user.create as jest.Mock).mockResolvedValue(mockUser);

      const requestBody = {
        email: 'newuser@example.com',
        password: 'SecurePassword123!',
        // No name provided
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/signup', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      await POST(request);

      // Assert: Should use email prefix as name
      expect(prisma.user.create).toHaveBeenCalledWith({
        data: {
          email: 'newuser@example.com',
          password: mockHashedPassword,
          name: 'newuser', // Extracted from email
        },
      });
    });

    it('should return 400 when email is missing', async () => {
      // Arrange
      const requestBody = {
        password: 'SecurePassword123!',
        name: 'New User',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/signup', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(400);
      expect(data).toEqual({ error: 'Email and password are required' });
      expect(prisma.user.findUnique).not.toHaveBeenCalled();
    });

    it('should return 400 when password is missing', async () => {
      // Arrange
      const requestBody = {
        email: 'newuser@example.com',
        name: 'New User',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/signup', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(400);
      expect(data).toEqual({ error: 'Email and password are required' });
      expect(prisma.user.findUnique).not.toHaveBeenCalled();
    });

    it('should return 400 when user already exists', async () => {
      // Arrange
      const existingUser = {
        id: 'existing-user',
        email: 'existing@example.com',
        name: 'Existing User',
        password: 'hashed_password',
      };

      (prisma.user.findUnique as jest.Mock).mockResolvedValue(existingUser);

      const requestBody = {
        email: 'existing@example.com',
        password: 'NewPassword123!',
        name: 'New User',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/signup', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(400);
      expect(data).toEqual({ error: 'User already exists' });
      expect(bcrypt.hash).not.toHaveBeenCalled();
      expect(prisma.user.create).not.toHaveBeenCalled();
    });

    it('should handle database errors during user lookup', async () => {
      // Arrange
      (prisma.user.findUnique as jest.Mock).mockRejectedValue(new Error('Database connection failed'));

      const requestBody = {
        email: 'newuser@example.com',
        password: 'SecurePassword123!',
        name: 'New User',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/signup', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Something went wrong' });
    });

    it('should handle database errors during user creation', async () => {
      // Arrange
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);
      (bcrypt.hash as jest.Mock).mockResolvedValue('hashed_password');
      (prisma.user.create as jest.Mock).mockRejectedValue(new Error('Failed to create user'));

      const requestBody = {
        email: 'newuser@example.com',
        password: 'SecurePassword123!',
        name: 'New User',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/signup', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Something went wrong' });
    });

    it('should handle bcrypt hashing errors', async () => {
      // Arrange
      (prisma.user.findUnique as jest.Mock).mockResolvedValue(null);
      (bcrypt.hash as jest.Mock).mockRejectedValue(new Error('Hashing failed'));

      const requestBody = {
        email: 'newuser@example.com',
        password: 'SecurePassword123!',
        name: 'New User',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/signup', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(500);
      expect(data).toEqual({ error: 'Something went wrong' });
      expect(prisma.user.create).not.toHaveBeenCalled();
    });

    it('should handle edge case: empty string email', async () => {
      // Arrange
      const requestBody = {
        email: '',
        password: 'SecurePassword123!',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/signup', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(400);
      expect(data).toEqual({ error: 'Email and password are required' });
    });

    it('should handle edge case: empty string password', async () => {
      // Arrange
      const requestBody = {
        email: 'newuser@example.com',
        password: '',
      };

      // Act
      const request = new NextRequest('http://localhost:3000/api/signup', {
        method: 'POST',
        body: JSON.stringify(requestBody),
      });
      const response = await POST(request);
      const data = await response.json();

      // Assert
      expect(response.status).toBe(400);
      expect(data).toEqual({ error: 'Email and password are required' });
    });
  });
});
