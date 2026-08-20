# Caption Length Validation Tests

This directory contains unit tests for the caption length validation feature in the Instagram Clone app.

## Test Files

### 1. `validation.test.js`
Tests for the validation utility functions:
- `isValidCaptionLength()` - Validates caption length
- `getRemainingCharacters()` - Calculates remaining characters
- `isNearCharacterLimit()` - Checks if near the 200 character limit
- `truncateCaption()` - Truncates captions exceeding the limit

### 2. `Save.test.js`
Tests for the Save component caption validation:
- Caption input handling
- Upload validation
- Mention suggestion validation
- Character counter display
- Edge cases (unicode, special characters, etc.)

## Running Tests

To run these tests, you would need to set up Jest and React Native Testing Library:

```bash
# Install dependencies
npm install --save-dev jest @testing-library/react-native @testing-library/jest-native

# Add to package.json scripts:
"test": "jest",
"test:watch": "jest --watch",
"test:coverage": "jest --coverage"

# Run tests
npm test
```

## Test Coverage

The tests cover:
- ✅ Valid captions (0-200 characters)
- ✅ Invalid captions (>200 characters)
- ✅ Edge cases (exactly 200 characters)
- ✅ Empty captions
- ✅ Special characters and emojis
- ✅ Multiline captions
- ✅ Mentions (@username)
- ✅ Character counter display
- ✅ Warning state (within 20 chars of limit)
- ✅ Upload validation
- ✅ Unicode characters
- ✅ Boundary conditions

## Implementation Details

### Maximum Caption Length
The caption length is limited to **200 characters** as defined by the `MAX_CAPTION_LENGTH` constant.

### Validation Points
1. **Input Level**: The `handleCaptionChange` function prevents typing beyond 200 characters
2. **Mention Level**: The `onSuggestionTap` function validates before adding mentions
3. **Upload Level**: The `uploadImage` function validates before submitting the post

### User Feedback
- Character counter shows current/max characters (e.g., "150/200")
- Counter turns red and bold when within 20 characters of the limit
- Error snackbar displays if attempting to upload with invalid caption length
