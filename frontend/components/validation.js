/**
 * Validation utilities for Instagram Clone
 */

export const MAX_CAPTION_LENGTH = 200;

/**
 * Validates if a caption is within the allowed character limit
 * @param {string} caption - The caption text to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export const isValidCaptionLength = (caption) => {
    if (typeof caption !== 'string') {
        return false;
    }
    return caption.length <= MAX_CAPTION_LENGTH;
};

/**
 * Gets the remaining character count for a caption
 * @param {string} caption - The caption text
 * @returns {number} - Number of remaining characters
 */
export const getRemainingCharacters = (caption) => {
    if (typeof caption !== 'string') {
        return MAX_CAPTION_LENGTH;
    }
    return MAX_CAPTION_LENGTH - caption.length;
};

/**
 * Checks if the caption is near the character limit (within 20 chars)
 * @param {string} caption - The caption text
 * @returns {boolean} - True if near limit, false otherwise
 */
export const isNearCharacterLimit = (caption) => {
    const remaining = getRemainingCharacters(caption);
    return remaining <= 20 && remaining >= 0;
};

/**
 * Truncates caption to max length if it exceeds
 * @param {string} caption - The caption text
 * @returns {string} - Truncated caption
 */
export const truncateCaption = (caption) => {
    if (typeof caption !== 'string') {
        return '';
    }
    if (caption.length > MAX_CAPTION_LENGTH) {
        return caption.substring(0, MAX_CAPTION_LENGTH);
    }
    return caption;
};
