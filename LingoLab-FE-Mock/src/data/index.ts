/**
 * Combined Mock Data for LingoLab Frontend Testing
 * This file provides sample data for UI components
 */

// Re-export everything from mockData.ts
export * from './mockData';

// ============ ADDITIONAL TYPES FOR LEGACY PAGES ============
export type TaskType = "WRITING" | "SPEAKING" | "READING";
export type SubmissionStatus = "NOT_STARTED" | "PENDING" | "SUBMITTED" | "GRADED";

export interface Student {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Class {
  id: string;
  name: string;
  studentIds: string[];
}

export interface Assignment {
  id: string;
  title: string;
  type: TaskType;
  classId: string;
  dueDate: string;
  description?: string;
}

export interface AIFeedback {
  score: number;
  feedback: string;
  strengths?: string[];
  weaknesses?: string[];
}

export interface Submission {
  id: string;
  studentId: string;
  assignmentId: string;
  status: SubmissionStatus;
  submittedAt?: string;
  aiFeedback?: AIFeedback;
}

// ============ MOCK DATA FOR LEGACY PAGES ============

// Mock Students (legacy format)
export const mockStudents: Student[] = [
  {
    id: "s1",
    name: "Nguyen Van A",
    email: "nguyenvana@example.com",
    avatar: undefined,
  },
  {
    id: "s2",
    name: "Tran Thi B",
    email: "tranthib@example.com",
    avatar: undefined,
  },
  {
    id: "s3",
    name: "Le Van C",
    email: "levanc@example.com",
    avatar: undefined,
  },
  {
    id: "s4",
    name: "Pham Thi D",
    email: "phamthid@example.com",
    avatar: undefined,
  },
  {
    id: "s5",
    name: "Hoang Van E",
    email: "hoangvane@example.com",
    avatar: undefined,
  },
];

// Mock Classes (legacy format - compatible with old pages)
export const mockClasses: Class[] = [
  {
    id: "c1",
    name: "IELTS Writing Advanced",
    studentIds: ["s1", "s2"],
  },
  {
    id: "c2",
    name: "IELTS Speaking Intermediate",
    studentIds: ["s1", "s3"],
  },
  {
    id: "c3",
    name: "IELTS Foundation",
    studentIds: ["s4", "s5"],
  },
];

// Mock Assignments
export const mockAssignments: Assignment[] = [
  {
    id: "a1",
    title: "Writing Task 2 - Environment",
    type: "WRITING",
    classId: "c1",
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    description: "Write an essay about environmental issues. Discuss the causes and propose solutions.",
  },
  {
    id: "a2",
    title: "Speaking Part 2 - Describe a Place",
    type: "SPEAKING",
    classId: "c2",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    description: "Describe a place you have visited. You should say where it is, when you went there, what you did there, and explain why you liked it.",
  },
  {
    id: "a3",
    title: "Writing Task 1 - Graph Description",
    type: "WRITING",
    classId: "c1",
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    description: "Describe the given graph showing population changes.",
  },
  {
    id: "a4",
    title: "Speaking Part 1 - Daily Routine",
    type: "SPEAKING",
    classId: "c2",
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    description: "Talk about your daily routine and habits.",
  },
  {
    id: "a5",
    title: "Writing Task 2 - Technology",
    type: "WRITING",
    classId: "c3",
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
    description: "Some people think technology has made our lives more complicated. To what extent do you agree?",
  },
];

// Mock Submissions
export const mockSubmissions: Submission[] = [
  {
    id: "sub1",
    studentId: "s1",
    assignmentId: "a1",
    status: "GRADED",
    submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    aiFeedback: {
      score: 7.0,
      feedback: "Good essay structure with clear arguments. Your introduction effectively sets up the topic and your conclusion summarizes your main points well.",
      strengths: ["Clear thesis statement", "Good vocabulary range", "Logical paragraph structure"],
      weaknesses: ["Minor grammar errors in complex sentences", "Could use more specific examples"],
    },
  },
  {
    id: "sub2",
    studentId: "s1",
    assignmentId: "a2",
    status: "SUBMITTED",
    submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "sub3",
    studentId: "s2",
    assignmentId: "a1",
    status: "GRADED",
    submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    aiFeedback: {
      score: 6.5,
      feedback: "Good attempt but needs more examples to support your arguments.",
      strengths: ["Good introduction", "Clear opinion stated"],
      weaknesses: ["Lack of supporting examples", "Conclusion too short", "Some repetition of ideas"],
    },
  },
  {
    id: "sub4",
    studentId: "s3",
    assignmentId: "a2",
    status: "GRADED",
    submittedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    aiFeedback: {
      score: 6.0,
      feedback: "Good fluency but pronunciation needs improvement on certain sounds.",
      strengths: ["Natural speaking pace", "Good use of connectors"],
      weaknesses: ["Pronunciation of 'th' sounds", "Limited vocabulary variety"],
    },
  },
  {
    id: "sub5",
    studentId: "s2",
    assignmentId: "a3",
    status: "PENDING",
    submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "sub6",
    studentId: "s4",
    assignmentId: "a5",
    status: "NOT_STARTED",
  },
  {
    id: "sub7",
    studentId: "s5",
    assignmentId: "a5",
    status: "SUBMITTED",
    submittedAt: new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// Helper functions for legacy data
export const getStudentById = (id: string) => mockStudents.find(s => s.id === id);
export const getAssignmentById = (id: string) => mockAssignments.find(a => a.id === id);
export const getSubmissionsByStudent = (studentId: string) => mockSubmissions.filter(s => s.studentId === studentId);
export const getSubmissionsByAssignment = (assignmentId: string) => mockSubmissions.filter(s => s.assignmentId === assignmentId);
