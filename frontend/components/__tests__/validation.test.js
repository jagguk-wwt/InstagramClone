/**
 * Unit tests for validation utilities
 */

import {
    MAX_CAPTION_LENGTH,
    isValidCaptionLength,
    getRemainingCharacters,
    isNearCharacterLimit,
    truncateCaption
} from '../validation';

describe('Validation Utilities', () => {
    describe('MAX_CAPTION_LENGTH constant', () => {
        test('should be set to 200', () => {
            expect(MAX_CAPTION_LENGTH).toBe(200);
        });
    });

    describe('isValidCaptionLength', () => {
        test('should return true for empty string', () => {
            expect(isValidCaptionLength('')).toBe(true);
        });

        test('should return true for caption within limit', () => {
            expect(isValidCaptionLength('Hello world')).toBe(true);
        });

        test('should return true for caption at exactly 200 characters', () => {
            const caption = 'a'.repeat(200);
            expect(isValidCaptionLength(caption)).toBe(true);
        });

        test('should return false for caption exceeding 200 characters', () => {
            const caption = 'a'.repeat(201);
            expect(isValidCaptionLength(caption)).toBe(false);
        });

        test('should return false for non-string input', () => {
            expect(isValidCaptionLength(null)).toBe(false);
            expect(isValidCaptionLength(undefined)).toBe(false);
            expect(isValidCaptionLength(123)).toBe(false);
            expect(isValidCaptionLength({})).toBe(false);
            expect(isValidCaptionLength([])).toBe(false);
        });

        test('should handle special characters and emojis', () => {
            const caption = 'Test 🎉 @user #hashtag';
            expect(isValidCaptionLength(caption)).toBe(true);
        });

        test('should handle multiline captions', () => {
            const caption = 'Line 1\nLine 2\nLine 3';
            expect(isValidCaptionLength(caption)).toBe(true);
        });
    });

    describe('getRemainingCharacters', () => {
        test('should return 200 for empty string', () => {
            expect(getRemainingCharacters('')).toBe(200);
        });

        test('should return correct remaining count', () => {
            expect(getRemainingCharacters('Hello')).toBe(195);
            expect(getRemainingCharacters('a'.repeat(50))).toBe(150);
            expect(getRemainingCharacters('a'.repeat(100))).toBe(100);
        });

        test('should return 0 for caption at max length', () => {
            const caption = 'a'.repeat(200);
            expect(getRemainingCharacters(caption)).toBe(0);
        });

        test('should return negative for caption exceeding limit', () => {
            const caption = 'a'.repeat(201);
            expect(getRemainingCharacters(caption)).toBe(-1);
        });

        test('should return MAX_CAPTION_LENGTH for non-string input', () => {
            expect(getRemainingCharacters(null)).toBe(MAX_CAPTION_LENGTH);
            expect(getRemainingCharacters(undefined)).toBe(MAX_CAPTION_LENGTH);
            expect(getRemainingCharacters(123)).toBe(MAX_CAPTION_LENGTH);
        });
    });

    describe('isNearCharacterLimit', () => {
        test('should return false for empty caption', () => {
            expect(isNearCharacterLimit('')).toBe(false);
        });

        test('should return false when more than 20 characters remaining', () => {
            const caption = 'a'.repeat(179);
            expect(isNearCharacterLimit(caption)).toBe(false);
        });

        test('should return true when exactly 20 characters remaining', () => {
            const caption = 'a'.repeat(180);
            expect(isNearCharacterLimit(caption)).toBe(true);
        });

        test('should return true when less than 20 characters remaining', () => {
            const caption = 'a'.repeat(190);
            expect(isNearCharacterLimit(caption)).toBe(true);
        });

        test('should return true when at max length (0 remaining)', () => {
            const caption = 'a'.repeat(200);
            expect(isNearCharacterLimit(caption)).toBe(true);
        });

        test('should return false when exceeding limit', () => {
            const caption = 'a'.repeat(201);
            expect(isNearCharacterLimit(caption)).toBe(false);
        });

        test('should handle boundary cases correctly', () => {
            expect(isNearCharacterLimit('a'.repeat(179))).toBe(false); // 21 remaining
            expect(isNearCharacterLimit('a'.repeat(180))).toBe(true);  // 20 remaining
            expect(isNearCharacterLimit('a'.repeat(199))).toBe(true);  // 1 remaining
            expect(isNearCharacterLimit('a'.repeat(200))).toBe(true);  // 0 remaining
        });
    });

    describe('truncateCaption', () => {
        test('should return empty string for empty input', () => {
            expect(truncateCaption('')).toBe('');
        });

        test('should return same caption if within limit', () => {
            const caption = 'Hello world';
            expect(truncateCaption(caption)).toBe(caption);
        });

        test('should return same caption if at exactly 200 characters', () => {
            const caption = 'a'.repeat(200);
            expect(truncateCaption(caption)).toBe(caption);
        });

        test('should truncate caption exceeding limit', () => {
            const caption = 'a'.repeat(250);
            const truncated = truncateCaption(caption);
            expect(truncated.length).toBe(200);
            expect(truncated).toBe('a'.repeat(200));
        });

        test('should return empty string for non-string input', () => {
            expect(truncateCaption(null)).toBe('');
            expect(truncateCaption(undefined)).toBe('');
            expect(truncateCaption(123)).toBe('');
            expect(truncateCaption({})).toBe('');
        });

        test('should handle truncation at exact boundary', () => {
            const caption = 'a'.repeat(201);
            const truncated = truncateCaption(caption);
            expect(truncated.length).toBe(200);
        });

        test('should preserve content when truncating', () => {
            const caption = 'Hello world! '.repeat(20); // Will exceed 200
            const truncated = truncateCaption(caption);
            expect(truncated.length).toBe(200);
            expect(truncated.startsWith('Hello world!')).toBe(true);
        });
    });

    describe('Integration tests', () => {
        test('should work together for validation flow', () => {
            let caption = 'Test caption';
            
            expect(isValidCaptionLength(caption)).toBe(true);
            expect(getRemainingCharacters(caption)).toBe(188);
            expect(isNearCharacterLimit(caption)).toBe(false);
            
            caption = 'a'.repeat(190);
            expect(isValidCaptionLength(caption)).toBe(true);
            expect(getRemainingCharacters(caption)).toBe(10);
            expect(isNearCharacterLimit(caption)).toBe(true);
            
            caption = 'a'.repeat(250);
            expect(isValidCaptionLength(caption)).toBe(false);
            const truncated = truncateCaption(caption);
            expect(isValidCaptionLength(truncated)).toBe(true);
            expect(truncated.length).toBe(200);
        });
    });
});
