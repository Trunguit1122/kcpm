# FEEDBACK BR COMPLIANCE ANALYSIS

## Critical Finding: Message Codes Conflict

### Issue Discovery
The BR document (T_L SRS.docx) defines feedback-related messages as:
- **MSG-032**: Feedback summary must be at least 50 characters long
- **MSG-033**: Feedback summary sent successfully
- **MSG-034**: Comment exceeds the maximum limit of 1500 characters
- **MSG-035**: You can only edit comments within 24 hours of posting

However, in `/lingolab-backend/src/constants/messages.ts`, these codes are assigned to completely different messages:
- **MSG_032**: "You have been logged out successfully." (Logout)
- **MSG_033**: "Email verification link has expired..."
- **MSG_034**: "Password reset link has expired..."
- **MSG_035**: "Invalid or expired verification token."

### Impact
1. **BR76 (Feedback Min Length)**: ❌ Missing proper message code
2. **BR77 (Store in History)**: ⚠️ Implementation unclear
3. **BR78 (Comment Max Length)**: ❌ Missing proper message code
4. **BR79 (24h Edit Limit)**: ❌ **NOT IMPLEMENTED**

## BR76: Feedback Summary Min Length
**Status**: ✅ PARTIALLY IMPLEMENTED (wrong message code)

**Location**: `LingoLab-FE/src/pages/teacher/StudentDetailPage.tsx` (lines 267-270)

**Current Implementation**:
```typescript
if (!feedback || feedback.trim().length < 50) {
  message.error('Feedback summary must be at least 50 characters long.');
  return;
}
```

**Issue**: Hard-coded error message instead of using MSG-032

**Required Action**:
1. Add proper message code in backend `messages.ts`
2. Update frontend to use message from API response

---

## BR77: Store Feedback in Learner History  
**Status**: ⚠️ UNCLEAR

**Current Implementation**: Uses `evaluateAttempt()` API

**Required Verification**:
1. Check if backend stores feedback in attempt history table
2. Verify feedback is retrievable in student history view
3. Ensure feedback persistence across sessions

---

## BR78: Comment Max Length
**Status**: ✅ PARTIALLY IMPLEMENTED (wrong message code)

**Location**: `LingoLab-FE/src/pages/teacher/StudentDetailPage.tsx` (lines 302-306)

**Current Implementation**:
```typescript
if (comment.trim().length > 1500) {
  message.error('Comment exceeds the maximum limit of 1500 characters.');
  return;
}
```

**Issue**: Hard-coded error message instead of using MSG-034

**Required Action**:
1. Add proper message code in backend `messages.ts`  
2. Update frontend to use message from API response

---

## BR79: 24-Hour Edit Time Limit
**Status**: ❌ **NOT IMPLEMENTED**

**UC32 Requirement**: "Teachers can only edit comments within 24 hours of posting them."

**Missing Implementation**:
1. No check for comment creation timestamp
2. No MSG-035 error message shown
3. No disabled state for edit button after 24 hours
4. No validation in backend API

**Required Implementation**:

### Frontend (`StudentDetailPage.tsx`):
```typescript
const handleCommentSubmit = async () => {
  // Add check before allowing edit
  const commentAge = Date.now() - commentCreatedAt;
  const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;
  
  if (isEditMode && commentAge > TWENTY_FOUR_HOURS) {
    message.error('You can only edit comments within 24 hours of posting.');
    return;
  }
  
  // ... rest of implementation
}
```

### Backend (API validation needed):
- Check `created_at` timestamp of comment
- Return MSG-035 error if > 24 hours
- Prevent update operation at database level

---

## Recommended Actions

### Priority 1: Fix Message Code Conflicts
1. Rename current MSG_032-MSG_035 to different codes (e.g., MSG_037-MSG_040)
2. Add proper feedback messages as MSG_032-MSG_035

### Priority 2: Implement BR79
1. Add `createdAt` field tracking for comments
2. Implement 24-hour validation in frontend
3. Implement 24-hour validation in backend API
4. Add proper error handling with MSG-035

### Priority 3: Verify BR77
1. Check backend database schema
2. Verify feedback storage in attempt history
3. Test feedback retrieval and persistence

---

## Testing Checklist
- [ ] BR76: Test min 50 chars validation with proper message
- [ ] BR77: Verify feedback saved in history
- [ ] BR77: Verify feedback retrievable after session
- [ ] BR78: Test max 1500 chars validation with proper message
- [ ] BR79: Test 24-hour edit limit validation
- [ ] BR79: Test disabled edit button after 24 hours
- [ ] BR79: Test backend API rejection after 24 hours

---

## Related Files
- `/lingolab-backend/src/constants/messages.ts` - Message definitions
- `/lingolab-backend/docs/T_L SRS.docx (2).md` - BR specifications (lines 770-850)
- `/LingoLab-FE/src/pages/teacher/StudentDetailPage.tsx` - Feedback UI (lines 255-310)
- `/lingolab-backend/docs/BR_COMPLIANCE_CHECKLIST.md` - Current checklist (incomplete)
