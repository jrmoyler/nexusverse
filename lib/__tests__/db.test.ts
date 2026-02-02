/**
 * Unit tests for lib/db.ts
 * Tests Prisma client singleton pattern and environment handling
 */

import { PrismaClient } from '@prisma/client';

// We need to test the module behavior, so we'll mock PrismaClient
jest.mock('@prisma/client', () => {
  const mockPrismaClient = {
    $connect: jest.fn(),
    $disconnect: jest.fn(),
  };
  return {
    PrismaClient: jest.fn(() => mockPrismaClient),
  };
});

describe('lib/db', () => {
  let originalEnv: string | undefined;
  let mockPrismaInstance: any;

  beforeEach(() => {
    // Save original NODE_ENV
    originalEnv = process.env.NODE_ENV;

    // Clear module cache to get fresh instance
    jest.resetModules();
    jest.clearAllMocks();

    // Get mock instance
    mockPrismaInstance = new PrismaClient();
  });

  afterEach(() => {
    // Restore original NODE_ENV
    if (originalEnv !== undefined) {
      process.env.NODE_ENV = originalEnv;
    } else {
      delete process.env.NODE_ENV;
    }
  });

  describe('Prisma Client Initialization', () => {
    it('should create a new PrismaClient instance', () => {
      // Act: Import the module
      const { prisma } = require('../db');

      // Assert: Should have created a PrismaClient
      expect(prisma).toBeDefined();
      expect(PrismaClient).toHaveBeenCalled();
    });

    it('should use singleton pattern in non-production', () => {
      // Arrange: Set to development mode
      process.env.NODE_ENV = 'development';

      // Act: Import multiple times
      jest.resetModules();
      const { prisma: prisma1 } = require('../db');
      const { prisma: prisma2 } = require('../db');

      // Assert: Should return same instance
      expect(prisma1).toBe(prisma2);
    });

    it('should handle production environment', () => {
      // Arrange: Set to production mode
      process.env.NODE_ENV = 'production';

      // Act: Import the module
      jest.resetModules();
      const { prisma } = require('../db');

      // Assert: Should still create instance
      expect(prisma).toBeDefined();
      expect(PrismaClient).toHaveBeenCalled();
    });

    it('should handle test environment', () => {
      // Arrange: Set to test mode
      process.env.NODE_ENV = 'test';

      // Act: Import the module
      jest.resetModules();
      const { prisma } = require('../db');

      // Assert: Should create instance
      expect(prisma).toBeDefined();
    });
  });

  describe('Environment Handling', () => {
    it('should work when NODE_ENV is undefined', () => {
      // Arrange: Remove NODE_ENV
      delete process.env.NODE_ENV;

      // Act: Import the module
      jest.resetModules();
      const { prisma } = require('../db');

      // Assert: Should still work
      expect(prisma).toBeDefined();
    });

    it('should work with custom NODE_ENV values', () => {
      // Arrange: Set custom environment
      process.env.NODE_ENV = 'staging';

      // Act: Import the module
      jest.resetModules();
      const { prisma } = require('../db');

      // Assert: Should still work
      expect(prisma).toBeDefined();
    });
  });

  describe('Global Prisma Instance', () => {
    it('should attach prisma to global in non-production', () => {
      // Arrange: Set to development
      process.env.NODE_ENV = 'development';

      // Act: Import the module
      jest.resetModules();
      require('../db');

      // Assert: Should be attached to global
      const globalWithPrisma = globalThis as any;
      expect(globalWithPrisma.prisma).toBeDefined();
    });

    it('should reuse global instance without module reset in development', () => {
      // Arrange: Set to development
      process.env.NODE_ENV = 'development';
      jest.resetModules();

      // Act: Import module and track PrismaClient instantiations
      const { prisma: prisma1 } = require('../db');
      const callCountAfterFirst = (PrismaClient as jest.Mock).mock.calls.length;

      // Import again WITHOUT resetting modules (this simulates multiple requires in same process)
      const { prisma: prisma2 } = require('../db');
      const callCountAfterSecond = (PrismaClient as jest.Mock).mock.calls.length;

      // Assert: Fix - Without module reset, should reuse the same instance
      // So PrismaClient constructor should only be called once
      expect(callCountAfterSecond).toBe(callCountAfterFirst);
      expect(prisma1).toBe(prisma2);
    });
  });

  describe('Export Verification', () => {
    it('should export prisma as named export', () => {
      // Act
      const db = require('../db');

      // Assert
      expect(db).toHaveProperty('prisma');
      expect(db.prisma).toBeDefined();
    });

    it('should not export default', () => {
      // Act
      const db = require('../db');

      // Assert: Default export should not be prisma
      expect(db.default).toBeUndefined();
    });
  });
});
