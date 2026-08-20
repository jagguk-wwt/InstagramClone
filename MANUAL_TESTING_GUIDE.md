# Manual Testing Guide - Caption Length Limit Feature

## Overview
This guide provides step-by-step instructions for manually testing the 200-character caption limit feature on the post creation screen.

## Prerequisites
- Instagram Clone app running on a device or emulator
- User account logged in
- Camera/gallery permissions granted

## Test Scenarios

### Test 1: Basic Caption Input
**Objective**: Verify that users can type captions up to 200 characters

**Steps**:
1. Navigate to the Camera screen (Add Post tab)
2. Take a photo or select one from gallery
3. Proceed to the Save screen
4. Type a short caption (e.g., "Test caption")
5. Observe the character counter

**Expected Result**:
- Character counter displays "X/200" where X is the current character count
- Caption can be typed normally
- Counter text is gray

### Test 2: Character Counter Warning
**Objective**: Verify that the character counter shows a warning when approaching the limit

**Steps**:
1. On the Save screen with a photo/video
2. Type or paste a caption with 180+ characters
3. Observe the character counter

**Expected Result**:
- When remaining characters ≤ 20, counter turns red and bold
- Counter still displays accurate count (e.g., "185/200")

### Test 3: Maximum Length Enforcement
**Objective**: Verify that captions cannot exceed 200 characters

**Steps**:
1. On the Save screen
2. Try to type or paste a caption longer than 200 characters
3. Attempt to continue typing after reaching 200 characters

**Expected Result**:
- Caption is limited to exactly 200 characters
- Additional characters cannot be typed
- Character counter shows "200/200" in red/bold

### Test 4: Upload Validation
**Objective**: Verify that posts with valid captions can be uploaded

**Steps**:
1. On the Save screen with a valid caption (≤200 chars)
2. Tap the checkmark button in the header
3. Wait for upload to complete

**Expected Result**:
- Upload proceeds normally
- "Upload in progress..." message appears
- Post is successfully created and user returns to feed

### Test 5: Mention Validation
**Objective**: Verify that mentions respect the character limit

**Steps**:
1. On the Save screen
2. Type a caption with 190 characters
3. Type "@" to trigger mention suggestions
4. Select a username from suggestions

**Expected Result**:
- If adding the mention would exceed 200 characters, it should not be added
- If within limit, mention is added normally
- Character counter updates accordingly

### Test 6: Special Characters and Emojis
**Objective**: Verify that special characters and emojis are counted correctly

**Steps**:
1. On the Save screen
2. Type a caption with emojis (e.g., "Hello 🎉🎊🌟")
3. Add special characters (@, #, $, %, etc.)
4. Observe character counter

**Expected Result**:
- Each emoji counts as its actual character length
- Special characters are counted
- Counter remains accurate

### Test 7: Multiline Captions
**Objective**: Verify that line breaks are handled correctly

**Steps**:
1. On the Save screen
2. Type a caption with multiple lines (press Enter/Return)
3. Observe character counter

**Expected Result**:
- Line breaks are counted as characters
- Counter updates correctly
- Caption can span multiple lines within the 200 character limit

### Test 8: Copy-Paste Long Text
**Objective**: Verify that pasting long text is handled correctly

**Steps**:
1. Copy a text longer than 200 characters from another app
2. On the Save screen, paste into caption field
3. Observe the result

**Expected Result**:
- Only the first 200 characters are pasted
- Character counter shows "200/200"
- No error occurs

### Test 9: Edge Case - Exactly 200 Characters
**Objective**: Verify behavior at exactly the limit

**Steps**:
1. On the Save screen
2. Type or paste exactly 200 characters
3. Try to add one more character
4. Tap the upload button

**Expected Result**:
- Caption accepts exactly 200 characters
- Cannot add the 201st character
- Upload succeeds
- Counter shows "200/200" in red/bold

### Test 10: Empty Caption
**Objective**: Verify that empty captions are allowed

**Steps**:
1. On the Save screen
2. Leave caption field empty
3. Tap the upload button

**Expected Result**:
- Upload proceeds normally
- Counter shows "0/200"
- Post is created without a caption

## Test Results Template

| Test # | Test Name | Status | Notes |
|--------|-----------|--------|-------|
| 1 | Basic Caption Input | ⬜ Pass / ⬜ Fail | |
| 2 | Character Counter Warning | ⬜ Pass / ⬜ Fail | |
| 3 | Maximum Length Enforcement | ⬜ Pass / ⬜ Fail | |
| 4 | Upload Validation | ⬜ Pass / ⬜ Fail | |
| 5 | Mention Validation | ⬜ Pass / ⬜ Fail | |
| 6 | Special Characters/Emojis | ⬜ Pass / ⬜ Fail | |
| 7 | Multiline Captions | ⬜ Pass / ⬜ Fail | |
| 8 | Copy-Paste Long Text | ⬜ Pass / ⬜ Fail | |
| 9 | Edge Case - 200 Chars | ⬜ Pass / ⬜ Fail | |
| 10 | Empty Caption | ⬜ Pass / ⬜ Fail | |

## Known Limitations

1. The `maxLength` prop on `MentionsTextInput` may not work on all platforms - the JavaScript validation in `handleCaptionChange` is the primary enforcement mechanism
2. Some emoji characters may count as multiple characters depending on the platform

## Reporting Issues

If any test fails, please document:
- Device/emulator used
- OS version
- Exact steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
