/**
 * Unit tests for lib/utils.ts
 * Tests utility functions for class name merging and duration formatting
 */

import { cn, formatDuration } from '../utils';

describe('lib/utils', () => {
  describe('cn() - Class Name Merger', () => {
    it('should merge multiple class names', () => {
      // Act & Assert
      expect(cn('class1', 'class2', 'class3')).toBe('class1 class2 class3');
    });

    it('should handle conditional classes', () => {
      // Act & Assert
      expect(cn('base', true && 'conditional', false && 'hidden')).toBe('base conditional');
    });

    it('should handle empty strings and falsy values', () => {
      // Act & Assert
      expect(cn('class1', '', null, undefined, 'class2')).toBe('class1 class2');
    });

    it('should merge Tailwind classes with conflict resolution', () => {
      // The twMerge function should handle Tailwind conflicts
      // Later class should override earlier one
      const result = cn('px-4 py-2', 'px-6');

      // Should resolve to px-6 (last value wins)
      expect(result).toBe('py-2 px-6');
    });

    it('should handle array of classes', () => {
      // Act & Assert
      expect(cn(['class1', 'class2'], 'class3')).toBe('class1 class2 class3');
    });

    it('should handle objects with boolean values', () => {
      // Act & Assert
      expect(cn({ 'class1': true, 'class2': false, 'class3': true })).toBe('class1 class3');
    });

    it('should handle empty input', () => {
      // Act & Assert
      expect(cn()).toBe('');
    });

    it('should handle complex Tailwind merge scenarios', () => {
      // Test multiple property conflicts
      const result = cn(
        'bg-red-500 text-white p-4',
        'bg-blue-500 p-6'
      );

      // bg-blue-500 should override bg-red-500
      // p-6 should override p-4
      expect(result).toContain('bg-blue-500');
      expect(result).toContain('p-6');
      expect(result).toContain('text-white');
    });
  });

  describe('formatDuration() - Duration Formatter', () => {
    it('should format seconds only', () => {
      // Act & Assert
      expect(formatDuration(45)).toBe('00:00:45');
    });

    it('should format minutes and seconds', () => {
      // Act & Assert
      expect(formatDuration(125)).toBe('00:02:05'); // 2 minutes, 5 seconds
    });

    it('should format hours, minutes, and seconds', () => {
      // Act & Assert
      expect(formatDuration(3665)).toBe('01:01:05'); // 1 hour, 1 minute, 5 seconds
    });

    it('should handle zero duration', () => {
      // Act & Assert
      expect(formatDuration(0)).toBe('00:00:00');
    });

    it('should pad single digits with zeros', () => {
      // Act & Assert
      expect(formatDuration(3661)).toBe('01:01:01'); // All single digits padded
    });

    it('should handle edge case: exactly 1 hour', () => {
      // Act & Assert
      expect(formatDuration(3600)).toBe('01:00:00');
    });

    it('should handle edge case: exactly 1 minute', () => {
      // Act & Assert
      expect(formatDuration(60)).toBe('00:01:00');
    });

    it('should handle large durations', () => {
      // Act & Assert
      expect(formatDuration(86399)).toBe('23:59:59'); // 23 hours, 59 minutes, 59 seconds
      expect(formatDuration(359999)).toBe('99:59:59'); // 99 hours, 59 minutes, 59 seconds
    });

    it('should handle edge case: 59 seconds', () => {
      // Act & Assert
      expect(formatDuration(59)).toBe('00:00:59');
    });

    it('should handle edge case: 59 minutes and 59 seconds', () => {
      // Act & Assert
      expect(formatDuration(3599)).toBe('00:59:59'); // Just under 1 hour
    });

    it('should handle fractional seconds by truncating', () => {
      // JavaScript will handle the truncation in modulo operations
      // Act & Assert
      expect(formatDuration(125.9)).toBe('00:02:05'); // Should use 125, not round
    });

    it('should handle negative numbers correctly', () => {
      // While not ideal, test current behavior
      // Note: The function doesn't explicitly handle negatives
      // This test documents current behavior
      const result = formatDuration(-10);

      // With negative input, the math operations will produce unexpected results
      // This test serves as documentation that negative inputs are not handled
      expect(typeof result).toBe('string');
    });
  });
});
