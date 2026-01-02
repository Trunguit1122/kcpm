/**
 * Message constants as defined in SRS document
 * Following BR (Business Rules) specifications
 * 
 * These messages MUST match the SRS specification EXACTLY
 * DO NOT modify these messages without updating the SRS document
 */

export const Messages = {
  // Authentication Messages (UC1: Sign Up) - BR2, BR3, BR4, BR5
  MSG_001: "Invalid email format. Please check again (e.g., user@example.com).", // BR2
  MSG_002: "This email is already registered. Please sign in or use another email.", // BR3
  MSG_003: "Passwords must be 8-32 characters, containing uppercase, lowercase, number, and special char.", // BR4
  MSG_004: "Registration successful. Please check your email to verify your account.", // BR5
  
  // Authentication Messages (UC2: Sign In) - BR6, BR7, BR8
  MSG_005: "Invalid email or password. Please try again.", // BR6
  MSG_006: "Your account is inactive or locked. Please contact Admin.", // BR7
  MSG_007: "Too many failed attempts. Account locked for 15 minutes.", // BR8
  
  // Forgot Password Messages (UC3: Forgot/Reset Password) - BR9, BR11
  MSG_008: "If this email exists, a password reset link has been sent.", // BR9
  MSG_009: "The new password cannot be the same as the current password.", // BR11
  
  // Profile Messages (UC4: Update Profile) - BR12, BR13, BR14
  MSG_010: "Display Name is invalid (Empty or contains prohibited words).", // BR12
  MSG_011: "Invalid file. Please upload a JPG/PNG image under 2MB.", // BR13
  
  // Practice Messages (UC8: Record Audio) - BR22, BR23, BR25
  MSG_012: "Microphone access denied. Please allow access in browser settings.", // BR22
  MSG_013: "Recording is too short (< 30s). Please try again.", // BR23
  MSG_014: "Filename contains invalid characters. Use only letters, numbers, '-', and '_'.", // BR25
  
  // Submit Messages (UC10: Submit Speaking Attempt) - BR27, BR28, BR36
  MSG_015: "Please select a recording to submit.", // BR27
  MSG_016: "Scoring service timeout. Please try again later.", // BR28
  MSG_017: "Invalid score. The score must be between 0.0 and 9.0 (step 0.5).", // BR36
  
  // General Messages - BR14, BR16, BR33
  MSG_018: "Profile updated successfully.", // BR14
  MSG_019: "Your session has expired. Please log in again.", // BR16
  MSG_020: "Access denied. You do not have permission to view this resource.", // BR33
  
  // Report Messages - BR44, BR45
  MSG_021: "Report generation timed out. Please select a smaller date range.", // BR44
  MSG_022: "No data available to export.", // BR45
  
  // Writing Practice Messages (UC20-UC22) - BR48, BR49, BR51, BR52
  MSG_023: "You already have an active Writing session. Please complete or discard it before starting a new one.", // BR48
  MSG_024: "Failed to save your progress. Please check your internet connection.", // BR49 (autosave failure)
  MSG_025: "Your essay is too short. Please meet the minimum word count requirement to submit.", // BR51
  MSG_026: "The scoring process timed out. Please check your internet and try again.", // BR52
  
  // AI Scoring Messages (UC23) - BR54
  MSG_027: "AI Scoring failed due to a system error. Please request re-scoring.", // BR54
  
  // Compare Attempts Messages (UC25) - BR58, BR59, BR60
  MSG_028: "Please select at least 2 attempts to compare.", // BR58
  MSG_029: "You can only compare a maximum of 5 attempts at a time.", // BR59
  MSG_030: "Invalid selection. You can only compare attempts of the same skill type (e.g., only Writing).", // BR60
  
  // Retake Messages (UC26) - BR63
  MSG_031: "This prompt has been disabled or deleted and cannot be retaken.", // BR63
  
  // Feedback Summary Messages (UC31: Send Feedback Summary) - BR76
  MSG_032: "Feedback summary must be at least 50 characters long.", // BR76
  MSG_033: "Feedback summary sent successfully.", // BR76 success
  
  // Comment Messages (UC32: Comment on Attempt) - BR78, BR79
  MSG_034: "Comment exceeds the maximum limit of 1500 characters.", // BR78
  MSG_035: "You can only edit comments within 24 hours of posting.", // BR79
  
  // Class Management Messages (UC33: Manage Classes) - BR80, BR81
  MSG_036: "Class capacity reached. Each class can have a maximum of 200 learners.", // BR80
  MSG_037: "Class names already exist. Please choose a unique name.", // BR81
  
  // Prompt Management Messages (UC34: CRUD Practice Prompts) - BR83
  MSG_038: "Prompt text must be between 20 and 500 characters.", // BR83 validation
  MSG_039: "Practice prompt saved successfully.", // BR83 success
  
  // Lock/Unlock Learner Messages (UC36) - BR89
  MSG_040: "Are you sure you want to lock this learner's account? They will not be able to log in.", // BR89 confirmation
  
  // Extended Messages (not in original SRS MSG-001 to MSG-040 list, added for app completeness)
  // These support additional UI flows not covered in the original 40 messages
  MSG_041: "You have been logged out successfully.", // Logout success
  MSG_042: "Email verification link has expired. Please request a new one.", // Token expired
  MSG_043: "Password reset link has expired. Please request a new one.", // Reset token expired
  MSG_044: "Invalid or expired verification token.", // Generic token error
  MSG_045: "Account verified successfully! You can now sign in.", // Email verification success
  MSG_046: "Password changed successfully!", // Password change success (not in SRS, common UI need)
  MSG_047: "Submission successful! Your work has been submitted for scoring.", // Submission success
  MSG_048: "Class created successfully!", // Class creation success (BR81 complement)
  MSG_049: "Student removed from class successfully!", // Student removal success
  MSG_050: "Student added to class successfully!", // Student add success
  MSG_051: "Account locked successfully!", // Lock success (BR89 complement)
  MSG_052: "Account unlocked successfully!", // Unlock success (BR89 complement)
  MSG_053: "Draft saved successfully!", // Autosave success message
  MSG_054: "No content to save. Please add some content first.", // Empty content warning
  
  // Page UI Messages (Extended for UI completeness)
  MSG_055: "Invalid email format", // Email validation error (form)
  MSG_056: "Forgot password?", // ForgotPassword page title
  MSG_057: "Enter your email and we'll send you a reset link", // ForgotPassword description
  MSG_058: "Sending...", // Loading state
  MSG_059: "Send reset link", // Button text
  MSG_060: "Email sent!", // Success state title
  MSG_061: "If an account with email {email} exists, you will receive a password reset link shortly.", // Success description
  MSG_062: "Didn't receive the email? Check your spam folder or try again.", // Help text
  MSG_063: "Resend", // Resend button
  MSG_064: "Back to login", // Navigation link
  MSG_065: "Invalid link", // Invalid token title
  MSG_066: "The password reset link is invalid or has expired.", // Invalid link description
  MSG_067: "Request new link", // Request new link button
  MSG_068: "Reset password", // Reset page title
  MSG_069: "Enter a new password for your account", // Reset page description
  MSG_070: "New password", // Form label
  MSG_071: "Enter new password", // Placeholder
  MSG_072: "Confirm password", // Form label
  MSG_073: "Re-enter new password", // Placeholder
  MSG_074: "Password requirements:", // Requirements title
  MSG_075: "8-32 characters", // Requirement 1
  MSG_076: "At least 1 uppercase and 1 lowercase letter", // Requirement 2
  MSG_077: "At least 1 number", // Requirement 3
  MSG_078: "At least 1 special character", // Requirement 4
  MSG_079: "Processing...", // Processing state
  MSG_080: "Password reset successful!", // Success title
  MSG_081: "Your password has been updated. You can now sign in with your new password.", // Success description
  MSG_082: "Sign in now", // Sign in button
  MSG_083: "Password reset failed", // Error title
  MSG_084: "Verifying...", // Verifying state
  MSG_085: "Please wait a moment", // Wait message
  MSG_086: "Verification successful!", // Email verify success
  MSG_087: "Your email has been verified successfully!", // Verify success message
  MSG_088: "Verification failed", // Verify error title
  MSG_089: "Invalid or expired verification token.", // Verify error message
  MSG_090: "Verification failed. Token may have expired.", // Generic verify error
  MSG_091: "Register again", // Register again button
  MSG_092: "If you're having issues, please contact", // Help text
  MSG_093: "support", // Support link text
  MSG_094: "Prompt not found", // Empty prompt state
  MSG_095: "Go back", // Go back button
  MSG_096: "Password must be at least 8 characters", // Min length error
  MSG_097: "Password cannot exceed 32 characters", // Max length error
  MSG_098: "Password must contain at least 1 uppercase letter", // Uppercase error
  MSG_099: "Password must contain at least 1 lowercase letter", // Lowercase error
  MSG_100: "Password must contain at least 1 number", // Number error
  MSG_101: "Password must contain at least 1 special character", // Special char error
  MSG_102: "Passwords do not match", // Confirm mismatch
  MSG_103: "All password fields are required", // Empty fields error
  MSG_104: "New passwords do not match", // New password mismatch
  MSG_105: "Scoring in progress...", // Scoring progress title
  MSG_106: "AI is analyzing your {skillType} submission", // Scoring progress description
  MSG_107: "Estimated time remaining: {time}s...", // Time estimate
  MSG_108: "Your browser does not support the audio player.", // Audio fallback
  MSG_109: "Retake", // Retake button
  MSG_110: "While you wait:", // Wait info title
  MSG_111: "AI is analyzing each criterion according to IELTS standards", // Wait info 1
  MSG_112: "This process usually takes 20-40 seconds", // Wait info 2
  MSG_113: "You will receive a detailed report once completed", // Wait info 3
  MSG_114: "Back to Dashboard", // Back button
  MSG_115: "Scoring completed!", // Scoring complete title
  MSG_116: "Your submission has been scored by AI successfully", // Scoring complete description
  MSG_117: "View results", // View results button
  MSG_118: "Redirecting to results page...", // Redirect message
  MSG_119: "Scoring failed", // Scoring failed title
  MSG_120: "An error occurred during scoring. Please try again.", // Scoring failed description
  MSG_121: "If the error persists, please contact support or try resubmitting.", // Error help
  
  // Sign Up Page UI Messages
  MSG_122: "Create account", // Sign up page title
  MSG_123: "Sign up to become our user", // Sign up description
  MSG_124: "Last name", // Form label
  MSG_125: "First name", // Form label
  MSG_126: "Password", // Form label
  MSG_127: "At least 8 characters, including uppercase, number, and special character", // Password hint
  MSG_128: "Creating account...", // Loading state
  MSG_129: "Already have an account?", // Navigation text
  MSG_130: "Sign in", // Sign in link
  MSG_131: "By continuing, you agree to our", // Terms text
  MSG_132: "Terms of Service", // Terms link
  MSG_133: "and", // Connector
  MSG_134: "Privacy Policy", // Privacy link
  
  // Sign In Page UI Messages
  MSG_135: "Welcome back", // Sign in title
  MSG_136: "Enter your email to sign in", // Sign in description
  MSG_137: "Signing in...", // Loading state
  MSG_138: "Don't have an account?", // Navigation text
  MSG_139: "Sign up", // Sign up link
  MSG_140: "Sign in successful!", // Login success
  MSG_141: "Enter your email and password to sign in", // Sign in description
  
  // Profile Page UI Messages
  MSG_142: "Edit Profile", // Profile page title
  MSG_143: "Update your personal information and learning goals for your IELTS journey.", // Profile description
  MSG_144: "Personal Information", // Section title
  MSG_145: "Password Change", // Section title
  MSG_146: "Current Password", // Form label
  MSG_147: "New Password", // Form label
  MSG_148: "Confirm New Password", // Form label
  MSG_149: "Change Password", // Button text
  MSG_150: "Cancel", // Button text
  MSG_151: "Save Changes", // Button text
  MSG_152: "Remove", // Button text
  MSG_153: "Change Photo", // Button text
  MSG_154: "First Name", // Form label
  MSG_155: "Last Name", // Form label
  MSG_156: "Email Address", // Form label
  MSG_157: "Phone Number", // Form label
  MSG_158: "Bio & Learning Goals", // Form label
  MSG_159: "IELTS Target Band Score", // Form label
  MSG_160: "This helps our AI tailor your assignments.", // Help text

  // Lock/Unlock Learner Modal UI Messages (BR89-91)
  MSG_161: "Lock Student Account", // Modal title - lock
  MSG_162: "Unlock Student Account", // Modal title - unlock
  MSG_163: "Are you sure you want to lock {studentName}'s account? They will not be able to access the platform until unlocked.", // Lock confirmation
  MSG_164: "Are you sure you want to unlock {studentName}'s account? They will regain full access to the platform.", // Unlock confirmation
  MSG_165: "The student will be logged out immediately and won't be able to submit any assignments.", // Lock warning
  MSG_166: "Lock Account", // Lock button
  MSG_167: "Unlock Account", // Unlock button
  
  // Student Management Page UI Messages
  MSG_168: "Student Management", // Page title
  MSG_169: "Oversee and manage all your students in one place.", // Page description
  MSG_170: "Add New Student", // Button text
  MSG_171: "Search by name or email...", // Search placeholder
  MSG_172: "All Courses", // Filter option
  MSG_173: "All Status", // Filter option
  MSG_174: "Active", // Status option
  MSG_175: "Locked", // Status option
  MSG_176: "Student Name", // Table header
  MSG_177: "Enrolled Course", // Table header
  MSG_178: "Progress", // Table header
  MSG_179: "Last Active", // Table header
  MSG_180: "Actions", // Table header
  MSG_181: "Loading students...", // Loading state
  MSG_182: "No students found matching your filters.", // Empty state
  MSG_183: "View details", // Tooltip
  MSG_184: "Edit student", // Tooltip
  MSG_185: "Lock account", // Tooltip
  MSG_186: "Unlock account", // Tooltip
  MSG_187: "Delete student", // Tooltip
  MSG_188: "Unassigned", // Course status
  MSG_189: "Showing", // Pagination text
  MSG_190: "of", // Pagination text
  MSG_191: "Page", // Pagination text

  // Add New Student Page UI Messages
  MSG_192: "Back to Students", // Navigation
  MSG_193: "Enter the student's details and enroll them in a course.", // Page description
  MSG_194: "Student Information", // Section title
  MSG_195: "Full Name", // Form label
  MSG_196: "Full name is required", // Validation error
  MSG_197: "Contact Number", // Form label
  MSG_198: "Course Enrollment", // Section title
  MSG_199: "Enroll in Courses", // Form label
  MSG_200: "No classes available. Create a class first.", // Empty state
  MSG_201: "{count} course(s) selected", // Selection count
  MSG_202: "Add Student", // Button text
  MSG_203: "Adding...", // Loading state
  MSG_204: "A student with this email already exists", // Duplicate error
  MSG_205: "{studentName} has been enrolled in {count} course(s).", // Success description

  // Validation Error Messages
  MSG_206: "Score is required", // BR37 score validation
  MSG_207: "Comment cannot be empty", // BR78-79 comment validation
  MSG_208: "Report exported successfully", // BR44-45 export success
  MSG_209: "Instructions are required", // BR83 prompt validation

  // Feedback Sidebar UI Messages
  MSG_210: "Writing Content", // Media type label
  MSG_211: "Audio Recording", // Media type label
  MSG_212: "MP3 Audio", // Media format
  MSG_213: "Text Content", // Media format
  MSG_214: "Your browser does not support the audio player.", // Audio fallback
  MSG_215: "Word count: {count} words", // Word count
  MSG_216: "No content available", // Empty content
  MSG_217: "AI Score", // Section title
  MSG_218: "Detailed Analysis", // Section title
  MSG_219: "Overall Feedback", // Section title
  MSG_220: "Strengths", // Section title
  MSG_221: "Areas for Improvement", // Section title
  MSG_222: "Suggestions", // Section title
  MSG_223: "View Full Report", // Button text
  MSG_224: "Retake", // Button text

  // Auth API Fallback Messages
  MSG_225: "Login failed", // Fallback login error
  MSG_226: "Registration failed", // Fallback registration error

  // Server Errors (Standard HTTP errors)
  MSG_500: "An unexpected error occurred. Please try again later.",
  MSG_401: "Unauthorized. Please sign in to continue.",
  MSG_403: "Access denied. You do not have permission to perform this action.",
  MSG_404: "Resource not found.",
} as const;

export type MessageCode = keyof typeof Messages;

/**
 * Get message with parameter substitution
 */
export function getMessage(code: MessageCode, params?: Record<string, string | number>): string {
  let message: string = Messages[code];
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      message = message.replace(`{${key}}`, String(value));
    });
  }
  return message;
}
