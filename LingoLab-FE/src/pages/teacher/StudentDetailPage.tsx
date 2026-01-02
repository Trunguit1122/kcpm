import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  Edit3,
  FilePlus,
  Phone,
  MapPin,
  CheckCircle,
  Clock,
  FileText,
  Mic,
  BookOpen,
  ArrowRight,
  X,
  MessageSquare,
  Send,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants";
import { toast } from "sonner";
import { teacherApi } from "@/services/api";
import { Messages } from "@/constants/messages";
import {
  mockStudents,
  mockClasses,
  mockAssignments,
  mockSubmissions,
  type TaskType,
  type SubmissionStatus,
  type Submission,
} from "@/data";

type TaskFilter = "ALL" | "WRITING" | "SPEAKING";

export function StudentDetailPage() {
  const navigate = useNavigate();
  const { studentId } = useParams<{ studentId: string }>();
  const [taskFilter, setTaskFilter] = useState<TaskFilter>("ALL");
  
  // BR33: Permission check state
  const [hasAccess, setHasAccess] = useState<boolean>(true);
  const [isCheckingAccess, setIsCheckingAccess] = useState<boolean>(true);
  
  // BR36-38: Teacher evaluation modal
  const [showEvaluationModal, setShowEvaluationModal] = useState(false);
  const [selectedSubmissionId, setSelectedSubmissionId] = useState<string | null>(null);
  const [manualScore, setManualScore] = useState<string>("");
  const [teacherComment, setTeacherComment] = useState("");
  const [isSubmittingEval, setIsSubmittingEval] = useState(false);
  
  // BR76-77: Feedback summary modal
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackSummary, setFeedbackSummary] = useState("");
  const [isSubmittingFeedback, setIsSubmittingFeedback] = useState(false);
  
  // BR78-79: Comment on attempt modal
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [attemptComment, setAttemptComment] = useState("");
  const [selectedAttemptId, setSelectedAttemptId] = useState<string | null>(null);
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [commentCreatedAt, setCommentCreatedAt] = useState<string | null>(null); // BR79: Track comment creation time
  const [isEditingComment, setIsEditingComment] = useState(false); // BR79: Track if editing existing comment
  
  // BR33: Check permission on mount
  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null;
    let isMounted = true;
    
    const checkStudentAccess = async () => {
      if (!studentId) return;
      
      if (isMounted) setIsCheckingAccess(true);
      try {
        // Try to fetch student details - if 403, no access
        await teacherApi.getLearnerById(studentId);
        if (isMounted) setHasAccess(true);
      } catch (error: any) {
        if (error.response?.status === 403 && isMounted) {
          toast.error(Messages.MSG_020);
          setHasAccess(false);
          timeoutId = setTimeout(() => {
            if (isMounted) navigate(ROUTES.TEACHER.STUDENTS);
          }, 2000);
        }
      } finally {
        if (isMounted) setIsCheckingAccess(false);
      }
    };
    
    checkStudentAccess();
    
    return () => {
      isMounted = false;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [studentId, navigate]);

  // Find student
  const student = mockStudents.find((s) => s.id === studentId);
  
  // BR33: Show loading while checking permission
  if (isCheckingAccess) {
    return (
      <div className='flex flex-col items-center justify-center py-12'>
        <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600'></div>
        <p className='text-slate-500 mt-4'>Checking access...</p>
      </div>
    );
  }
  
  // BR33: Show error if no access
  if (!hasAccess) {
    return (
      <div className='flex flex-col items-center justify-center py-12'>
        <p className='text-red-500 font-semibold'>Access Denied</p>
        <p className='text-slate-500 mt-2'>You do not have permission to view this student.</p>
      </div>
    );
  }

  if (!student) {
    return (
      <div className='flex flex-col items-center justify-center py-12'>
        <p className='text-slate-500'>Student not found</p>
        <Button
          variant='ghost'
          onClick={() => navigate(ROUTES.TEACHER.STUDENTS)}
          className='mt-4'
        >
          <ArrowLeft size={16} className='mr-2' />
          Back to Student List
        </Button>
      </div>
    );
  }

  // Get student's submissions
  const submissions = mockSubmissions.filter((s) => s.studentId === student.id);

  // Identify Student Classes
  const enrolledClassIds = mockClasses
    .filter((c) => c.studentIds.includes(student.id))
    .map((c) => c.id);

  // Identify All Assigned Tasks for those classes
  const allStudentAssignments = mockAssignments.filter((a) =>
    enrolledClassIds.includes(a.classId)
  );

  // Filter assignments based on selected task type
  const studentAssignments =
    taskFilter === "ALL"
      ? allStudentAssignments
      : allStudentAssignments.filter((a) => a.type === taskFilter);

  // Stats Calculation
  const gradedSubmissions = submissions.filter((s) => s.status === "GRADED");

  const getAverage = (subs: Submission[]) => {
    if (subs.length === 0) return 0;
    const sum = subs.reduce(
      (acc, curr) => acc + (curr.aiFeedback?.score || 0),
      0
    );
    return (sum / subs.length).toFixed(1);
  };

  const overallScore =
    gradedSubmissions.length > 0 ? getAverage(gradedSubmissions) : "N/A";

  // Calculate average by type
  const writingGraded = gradedSubmissions.filter((s) => {
    const a = mockAssignments.find((assign) => assign.id === s.assignmentId);
    return a?.type === "WRITING";
  });
  const speakingGraded = gradedSubmissions.filter((s) => {
    const a = mockAssignments.find((assign) => assign.id === s.assignmentId);
    return a?.type === "SPEAKING";
  });

  const writingScore = getAverage(writingGraded);
  const speakingScore = getAverage(speakingGraded);
  const readingScore = "6.5"; // Mock

  const getTaskIcon = (type?: TaskType) => {
    if (type === "WRITING") return <FileText size={20} />;
    if (type === "SPEAKING") return <Mic size={20} />;
    return <BookOpen size={20} />;
  };

  const getTaskColorClass = (type?: TaskType) => {
    if (type === "WRITING") return "bg-blue-50 text-blue-600 border-blue-100";
    if (type === "SPEAKING")
      return "bg-purple-50 text-purple-600 border-purple-100";
    return "bg-green-50 text-green-600 border-green-100";
  };

  // Reusable sanitization function for security (XSS prevention)
  const sanitizeInput = useCallback((input: string): string => {
    return input
      .replace(/<[^>]*>/g, '')        // Remove HTML tags
      .replace(/&[^;]+;/g, '')        // Remove HTML entities
      .replace(/javascript:/gi, '')   // Remove javascript: protocol
      .replace(/on\w+\s*=/gi, '')     // Remove event handlers
      .trim();
  }, []);

  // Calculate remaining time for BR79 (24-hour edit window)
  const calculateRemainingTime = useCallback((createdAt: string): string => {
    const now = new Date().getTime();
    const created = new Date(createdAt).getTime();
    const hoursLeft = 24 - (now - created) / (1000 * 60 * 60);
    
    if (hoursLeft <= 0) return '0h 0m';
    
    const hours = Math.floor(hoursLeft);
    const minutes = Math.floor((hoursLeft - hours) * 60);
    return `${hours}h ${minutes}m`;
  }, []);

  const handleBack = useCallback(() => {
    navigate(ROUTES.TEACHER.STUDENTS);
  }, [navigate]);
  
  // BR36-38: Handle teacher evaluation submission
  const handleEvaluationSubmit = useCallback(async () => {
    if (!selectedSubmissionId) return;
    
    // BR36: Require manual score
    if (!manualScore || manualScore.trim() === '') {
      toast.error(Messages.MSG_206);
      return;
    }
    
    // BR36: Score validation (0.0-9.0, step 0.5)
    const score = parseFloat(manualScore);
    if (isNaN(score) || score < 0 || score > 9 || score % 0.5 !== 0) {
      toast.error(Messages.MSG_017);
      return;
    }
    
    // BR37: Sanitize first, then check length (AFTER sanitization per SRS)
    const sanitizedComment = sanitizeInput(teacherComment);
    
    // BR78: Check sanitized length (max 1500 chars)
    if (sanitizedComment.length > 1500) {
      toast.error(Messages.MSG_034); // BR78
      return;
    }
    
    // Check sanitized length
    if (sanitizedComment.length === 0) {
      toast.error(Messages.MSG_207);
      return;
    }
    
    setIsSubmittingEval(true);
    try {
      await teacherApi.evaluateAttempt(selectedSubmissionId, {
        overallBand: score,
        feedback: sanitizedComment
      });
      toast.success(Messages.MSG_018);
      setShowEvaluationModal(false);
      setManualScore("");
      setTeacherComment("");
    } catch (error: any) {
      toast.error(error.response?.data?.message || Messages.MSG_500);
    } finally {
      setIsSubmittingEval(false);
    }
  }, [selectedSubmissionId, manualScore, teacherComment, sanitizeInput]);
  
  // BR76-77: Handle feedback summary submission
  const handleFeedbackSubmit = useCallback(async () => {
    if (!studentId) return;
    
    // Strip HTML and dangerous content using helper
    const sanitizedFeedback = sanitizeInput(feedbackSummary);
    
    // BR76: Minimum 50 characters validation (after sanitization)
    if (sanitizedFeedback.length < 50) {
      toast.error(Messages.MSG_032);
      return;
    }
    
    setIsSubmittingFeedback(true);
    try {
      // Note: This endpoint might need to be added to backend
      await teacherApi.evaluateAttempt(studentId, {
        overallBand: 0, // Placeholder
        feedback: sanitizedFeedback
      });
      toast.success(Messages.MSG_033);
      setShowFeedbackModal(false);
      setFeedbackSummary("");
    } catch (error: any) {
      toast.error(error.response?.data?.message || Messages.MSG_500);
    } finally {
      setIsSubmittingFeedback(false);
    }
  }, [studentId, feedbackSummary, sanitizeInput]);
  
  // BR79: Check if comment is within 24-hour edit window
  const isWithin24Hours = useCallback((createdAt: string | null): boolean => {
    if (!createdAt) return true; // New comment, allow
    const now = new Date().getTime();
    const created = new Date(createdAt).getTime();
    const hoursPassed = (now - created) / (1000 * 60 * 60);
    return hoursPassed <= 24;
  }, []);
  
  // BR78-79: Handle comment on attempt
  const handleCommentSubmit = useCallback(async () => {
    if (!selectedAttemptId) return;
    
    // BR79: Check 24-hour edit window if editing existing comment
    if (isEditingComment && commentCreatedAt && !isWithin24Hours(commentCreatedAt)) {
      toast.error(Messages.MSG_035);
      return;
    }
    
    // Strip HTML and dangerous content using helper
    const sanitizedAttemptComment = sanitizeInput(attemptComment);
    
    // BR78: Comment max 1500 chars validation (after sanitization)
    if (sanitizedAttemptComment.length > 1500) {
      toast.error(Messages.MSG_034);
      return;
    }
    
    if (sanitizedAttemptComment.length === 0) {
      toast.error(Messages.MSG_207);
      return;
    }
    
    setIsSubmittingComment(true);
    try {
      await teacherApi.evaluateAttempt(selectedAttemptId, {
        overallBand: 0, // Placeholder
        feedback: sanitizedAttemptComment
      });
      toast.success(isEditingComment ? "Comment updated" : "Comment added");
      setShowCommentModal(false);
      setAttemptComment("");
      setCommentCreatedAt(null);
      setIsEditingComment(false);
    } catch (error: any) {
      toast.error(error.response?.data?.message || Messages.MSG_500);
    } finally {
      setIsSubmittingComment(false);
    }
  }, [selectedAttemptId, isEditingComment, commentCreatedAt, attemptComment, isWithin24Hours, sanitizeInput]);
  
  // Calculate sanitized lengths for character counters (memoized)
  const sanitizedCommentLength = useMemo(() => {
    return sanitizeInput(teacherComment).length;
  }, [teacherComment, sanitizeInput]);

  const sanitizedFeedbackLength = useMemo(() => {
    return sanitizeInput(feedbackSummary).length;
  }, [feedbackSummary, sanitizeInput]);

  const sanitizedAttemptCommentLength = useMemo(() => {
    return sanitizeInput(attemptComment).length;
  }, [attemptComment, sanitizeInput]);

  // BR42-45: Handle export report
  const handleExportReport = useCallback(async (format: 'pdf' | 'xlsx') => {
    if (!studentId) return;
    
    const loadingToast = toast.loading(`Generating ${format.toUpperCase()} report...`);
    let timeoutId: NodeJS.Timeout | null = null;
    let blobUrl: string | null = null;
    const abortController = new AbortController();
    
    try {
      // BR44: Set timeout for 60 seconds
      const timeoutPromise = new Promise<never>((_, reject) => {
        timeoutId = setTimeout(() => {
          abortController.abort(); // Cancel request on timeout
          reject(new Error('TIMEOUT'));
        }, 60000);
      });
      
      const exportPromise = teacherApi.exportLearnerReport(studentId);
      
      const response = await Promise.race([exportPromise, timeoutPromise]);
      
      // Clear timeout on success
      if (timeoutId) clearTimeout(timeoutId);
      
      // Verify response is a Blob
      if (!(response instanceof Blob)) {
        throw new Error('Invalid response type');
      }
      
      // BR45: Check if report has data
      if (response.size === 0) {
        toast.dismiss(loadingToast);
        toast.error(Messages.MSG_022);
        return;
      }
      
      // BR43: Filename format Report_[StudentName]_[YYYYMMDD]
      const dateStr = new Date().toISOString().split('T')[0].replace(/-/g, '');
      const studentName = student.name.replace(/\s+/g, '_');
      const filename = `Report_${studentName}_${dateStr}.${format}`;
      
      // Download file
      blobUrl = window.URL.createObjectURL(response);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      
      toast.dismiss(loadingToast);
      toast.success(Messages.MSG_208);
    } catch (error: any) {
      toast.dismiss(loadingToast);
      
      if (timeoutId) clearTimeout(timeoutId);
      
      if (error.message === 'TIMEOUT' || error.name === 'AbortError') {
        // BR44: Timeout handling
        toast.error(Messages.MSG_021);
      } else if (error.response?.status === 404) {
        toast.error(Messages.MSG_404);
      } else if (error.response?.status === 403) {
        toast.error(Messages.MSG_403);
      } else {
        toast.error(error.response?.data?.message || Messages.MSG_500);
      }
    } finally {
      // Clean up blob URL to prevent memory leak
      if (blobUrl) {
        setTimeout(() => window.URL.revokeObjectURL(blobUrl!), 100);
      }
    }
  }, [studentId, student.name]);

  return (
    <div className='flex flex-col gap-6 animate-in slide-in-from-right duration-300 pb-12'>
      {/* Top Header Navigation */}
      <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
        <div className='flex flex-col gap-1'>
          <button
            onClick={handleBack}
            className='inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-900 mb-2 transition-colors'
          >
            <ArrowLeft size={16} />
            Back to Learner List
          </button>
          <h1 className='text-3xl font-bold text-slate-900'>{student.name}</h1>
          <p className='text-base text-slate-500'>
            Student ID: #{student.id.toUpperCase()} • Joined Jan 2024
          </p>
        </div>
        <div className='flex items-center gap-3 flex-wrap'>
          <div className='relative group'>
            <Button
              variant='outline'
              className='gap-2 hover:text-blue-600 hover:border-blue-600 hover:bg-blue-50'
            >
              <Download size={16} /> Export Report
            </Button>
            <div className='absolute top-full mt-2 right-0 w-40 bg-white border border-slate-200 rounded-lg shadow-lg z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all'>
              <button
                onClick={() => handleExportReport('pdf')}
                className='w-full text-left px-4 py-2 hover:bg-slate-50 text-sm rounded-t-lg'
              >
                📄 Export as PDF
              </button>
              <button
                onClick={() => handleExportReport('xlsx')}
                className='w-full text-left px-4 py-2 hover:bg-slate-50 text-sm rounded-b-lg'
              >
                📊 Export as Excel
              </button>
            </div>
          </div>
          <Button
            variant='outline'
            className='gap-2 hover:text-teal-600 hover:border-teal-600 hover:bg-teal-50'
            onClick={() => setShowFeedbackModal(true)}
          >
            <Send size={16} /> Send Feedback Summary
          </Button>
          <Button
            variant='outline'
            className='gap-2 hover:text-purple-600 hover:border-purple-600 hover:bg-purple-50'
          >
            <Edit3 size={16} /> Edit Profile
          </Button>
          <Button className='gap-2 bg-purple-600 hover:bg-purple-700 shadow-purple-200'>
            <FilePlus size={16} /> Assign Task
          </Button>
        </div>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2'>
        {/* Left Sidebar: Profile & Stats */}
        <div className='lg:col-span-4 flex flex-col gap-6'>
          {/* Profile Card */}
          <div className='bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm'>
            <div className='p-6 flex flex-col items-center border-b border-slate-100'>
              {student.avatar ? (
                <img
                  className='w-24 h-24 rounded-full mb-4 object-cover ring-4 ring-slate-50'
                  src={student.avatar}
                  alt={student.name}
                />
              ) : (
                <div className='w-24 h-24 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-3xl mb-4 ring-4 ring-slate-50'>
                  {student.name[0]}
                </div>
              )}
              <h2 className='text-xl font-bold text-slate-900'>
                {student.name}
              </h2>
              <p className='text-sm text-slate-500'>{student.email}</p>
            </div>
            <div className='p-6 space-y-4'>
              <div>
                <label className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>
                  Contact
                </label>
                <div className='flex items-center gap-2 mt-1 text-slate-700'>
                  <Phone size={16} className='text-slate-400' />
                  <span>+84 912 345 678</span>
                </div>
                <div className='flex items-center gap-2 mt-1 text-slate-700'>
                  <MapPin size={16} className='text-slate-400' />
                  <span>Ho Chi Minh City, Vietnam</span>
                </div>
              </div>
              <div>
                <label className='text-xs font-semibold text-slate-400 uppercase tracking-wider'>
                  Enrolled Course
                </label>
                <div className='mt-2 p-3 bg-slate-50 rounded-lg border border-slate-100'>
                  <p className='font-medium text-slate-900 text-sm'>
                    {mockClasses
                      .filter((c) => c.studentIds.includes(student.id))
                      .map((c) => c.name)
                      .join(", ") || "No Course"}
                  </p>
                  <div className='flex items-center gap-2 mt-2'>
                    <div className='w-full bg-slate-200 rounded-full h-1.5'>
                      <div
                        className='bg-teal-400 h-1.5 rounded-full'
                        style={{ width: "65%" }}
                      />
                    </div>
                    <span className='text-xs font-medium text-slate-600'>
                      65%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Summary */}
          <div className='bg-white rounded-xl border border-slate-200 p-6 shadow-sm'>
            <h3 className='text-lg font-bold text-slate-900 mb-4'>
              Performance Summary
            </h3>
            <div className='flex items-center justify-between mb-2'>
              <span className='text-sm text-slate-600'>Current Band Score</span>
              <span className='text-2xl font-bold text-purple-600'>
                {overallScore}
              </span>
            </div>
            <p className='text-xs text-slate-500 mb-6'>
              Based on {gradedSubmissions.length} graded tasks
            </p>

            <div className='space-y-4'>
              {/* Writing */}
              <div>
                <div className='flex items-center justify-between text-sm mb-1'>
                  <span className='flex items-center gap-2 text-slate-700'>
                    <span className='w-2 h-2 bg-blue-500 rounded-full' />
                    Writing
                  </span>
                  <span className='font-medium text-slate-900'>
                    {writingScore || "-"}
                  </span>
                </div>
                <div className='w-full bg-slate-100 rounded-full h-1.5'>
                  <div
                    className='bg-blue-500 h-1.5 rounded-full'
                    style={{ width: `${(Number(writingScore) / 9) * 100}%` }}
                  />
                </div>
              </div>

              {/* Speaking */}
              <div>
                <div className='flex items-center justify-between text-sm mb-1'>
                  <span className='flex items-center gap-2 text-slate-700'>
                    <span className='w-2 h-2 bg-purple-500 rounded-full' />
                    Speaking
                  </span>
                  <span className='font-medium text-slate-900'>
                    {speakingScore || "-"}
                  </span>
                </div>
                <div className='w-full bg-slate-100 rounded-full h-1.5'>
                  <div
                    className='bg-purple-500 h-1.5 rounded-full'
                    style={{ width: `${(Number(speakingScore) / 9) * 100}%` }}
                  />
                </div>
              </div>

              {/* Reading (Mock) */}
              <div>
                <div className='flex items-center justify-between text-sm mb-1'>
                  <span className='flex items-center gap-2 text-slate-700'>
                    <span className='w-2 h-2 bg-green-500 rounded-full' />
                    Reading
                  </span>
                  <span className='font-medium text-slate-900'>
                    {readingScore}
                  </span>
                </div>
                <div className='w-full bg-slate-100 rounded-full h-1.5'>
                  <div
                    className='bg-green-500 h-1.5 rounded-full'
                    style={{ width: `${(Number(readingScore) / 9) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Main: Task List */}
        <div className='lg:col-span-8'>
          <div className='bg-white rounded-xl border border-slate-200 h-full flex flex-col shadow-sm'>
            <div className='p-6 border-b border-slate-200 flex flex-wrap gap-4 items-center justify-between'>
              <div>
                <h3 className='text-lg font-bold text-slate-900'>
                  Task History
                </h3>
                <p className='text-sm text-slate-500 mt-1'>
                  All assignments and their current status.
                </p>
              </div>
              <div className='flex bg-slate-100 p-1 rounded-lg'>
                <button
                  onClick={() => setTaskFilter("ALL")}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                    taskFilter === "ALL"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setTaskFilter("WRITING")}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                    taskFilter === "WRITING"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Writing
                </button>
                <button
                  onClick={() => setTaskFilter("SPEAKING")}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                    taskFilter === "SPEAKING"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  Speaking
                </button>
              </div>
            </div>

            <div className='overflow-x-auto flex-1'>
              <table className='w-full text-sm text-left text-slate-500'>
                <thead className='text-xs text-slate-700 uppercase bg-slate-50'>
                  <tr>
                    <th className='px-6 py-3 font-medium'>Task Detail</th>
                    <th className='px-6 py-3 font-medium'>Due Date</th>
                    <th className='px-6 py-3 font-medium text-center'>Score</th>
                    <th className='px-6 py-3 font-medium'>Status</th>
                    <th className='px-6 py-3 font-medium text-right'>Action</th>
                  </tr>
                </thead>
                <tbody className='divide-y divide-slate-200'>
                  {studentAssignments.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className='text-center py-8 text-slate-400 italic'
                      >
                        {taskFilter === "ALL"
                          ? "No tasks assigned yet."
                          : `No ${taskFilter.toLowerCase()} tasks found.`}
                      </td>
                    </tr>
                  ) : (
                    studentAssignments.map((assignment) => {
                      const sub = submissions.find(
                        (s) => s.assignmentId === assignment.id
                      );
                      const status: SubmissionStatus =
                        sub?.status || "NOT_STARTED";

                      return (
                        <tr
                          key={assignment.id}
                          className='hover:bg-slate-50 transition-colors'
                        >
                          <td className='px-6 py-4'>
                            <div className='flex items-start gap-3'>
                              <div
                                className={`p-2 rounded-lg border ${getTaskColorClass(
                                  assignment.type
                                )}`}
                              >
                                {getTaskIcon(assignment.type)}
                              </div>
                              <div className='max-w-[180px]'>
                                <p
                                  className='font-medium text-slate-900 truncate'
                                  title={assignment.title}
                                >
                                  {assignment.title}
                                </p>
                                <p className='text-xs text-slate-500 truncate'>
                                  {assignment.type} Task
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className='px-6 py-4 whitespace-nowrap'>
                            {new Date(assignment.dueDate).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                          </td>
                          <td className='px-6 py-4 text-center'>
                            {sub?.aiFeedback?.score ? (
                              <span className='inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200'>
                                {sub.aiFeedback.score}
                              </span>
                            ) : (
                              <span className='text-slate-400 text-xs'>-</span>
                            )}
                          </td>
                          <td className='px-6 py-4'>
                            {status === "GRADED" ? (
                              <div className='flex items-center gap-1.5'>
                                <CheckCircle
                                  size={16}
                                  className='text-green-500'
                                />
                                <span className='text-slate-700 text-xs'>
                                  Graded
                                </span>
                              </div>
                            ) : status === "SUBMITTED" ? (
                              <div className='flex items-center gap-1.5'>
                                <Clock size={16} className='text-amber-500' />
                                <span className='text-slate-700 text-xs'>
                                  Submitted
                                </span>
                              </div>
                            ) : status === "PENDING" ? (
                              <div className='flex items-center gap-1.5'>
                                <Clock size={16} className='text-slate-400' />
                                <span className='text-slate-700 text-xs'>
                                  Draft
                                </span>
                              </div>
                            ) : (
                              <div className='flex items-center gap-1.5'>
                                <div className='w-4 h-4 rounded-full border border-slate-300' />
                                <span className='text-slate-400 text-xs'>
                                  Not Started
                                </span>
                              </div>
                            )}
                          </td>
                          <td className='px-6 py-4 text-right'>
                            {sub ? (
                              <div className='flex items-center justify-end gap-2'>
                                <button 
                                  onClick={() => {
                                    setSelectedAttemptId(sub.id);
                                    setShowCommentModal(true);
                                  }}
                                  className='text-teal-600 hover:text-teal-700 font-medium text-xs flex items-center gap-1'
                                  title="Add Comment"
                                >
                                  <MessageSquare size={14} />
                                </button>
                                <button 
                                  onClick={() => {
                                    setSelectedSubmissionId(sub.id);
                                    setShowEvaluationModal(true);
                                  }}
                                  className='text-purple-600 hover:text-purple-700 font-medium text-xs flex items-center gap-1 group'
                                >
                                  View Details{" "}
                                  <ArrowRight
                                    size={14}
                                    className='group-hover:translate-x-0.5 transition-transform'
                                  />
                                </button>
                              </div>
                            ) : (
                              <span className='text-slate-300 text-xs'>
                                No Data
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className='p-4 border-t border-slate-200 flex justify-center'>
              <button className='text-sm text-slate-500 hover:text-slate-900 font-medium transition-colors'>
                Load more history
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* BR36-38: Teacher Evaluation Modal */}
      {showEvaluationModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
          <div className='bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto'>
            <div className='p-6 border-b border-slate-200 flex justify-between items-center'>
              <h3 className='text-xl font-bold text-slate-900'>Add Teacher Evaluation</h3>
              <button
                onClick={() => setShowEvaluationModal(false)}
                className='text-slate-400 hover:text-slate-600 transition-colors'
              >
                <X size={20} />
              </button>
            </div>
            
            <div className='p-6 space-y-4'>
              <div>
                <label className='block text-sm font-medium text-slate-700 mb-2'>
                  Manual Score (0.0 - 9.0)
                </label>
                <input
                  type='number'
                  min='0'
                  max='9'
                  step='0.5'
                  value={manualScore}
                  onChange={(e) => setManualScore(e.target.value)}
                  placeholder='e.g., 7.5'
                  className='w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent'
                />
                <p className='text-xs text-slate-500 mt-1'>Score must be between 0.0 and 9.0 (step 0.5)</p>
              </div>
              
              <div>
                <label className='block text-sm font-medium text-slate-700 mb-2'>
                  Teacher Comment
                </label>
                <textarea
                  value={teacherComment}
                  onChange={(e) => setTeacherComment(e.target.value)}
                  maxLength={2500}
                  rows={5}
                  placeholder='Provide your evaluation comments...'
                  className='w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none'
                />
                {/* BR37: Show sanitized length (HTML stripped) */}
                <div className='flex items-center justify-between text-xs mt-1'>
                  <span className={`${
                    sanitizedCommentLength > 2000 ? 'text-red-600 font-medium' : 
                    sanitizedCommentLength > 1900 ? 'text-yellow-600' :
                    'text-slate-500'
                  }`}>
                    {sanitizedCommentLength > 2000 && '❌ '}
                    {sanitizedCommentLength > 1900 && sanitizedCommentLength <= 2000 && '⚠️ '}
                    {sanitizedCommentLength}/2000 characters (after HTML removal)
                    {sanitizedCommentLength > 2000 && ` - exceeds by ${sanitizedCommentLength - 2000}`}
                  </span>
                  {teacherComment.length !== sanitizedCommentLength && (
                    <span className='text-slate-400 text-xs'>
                      Raw: {teacherComment.length}
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className='p-6 border-t border-slate-200 flex justify-end gap-3'>
              <Button
                variant='outline'
                onClick={() => setShowEvaluationModal(false)}
                disabled={isSubmittingEval}
              >
                Cancel
              </Button>
              <Button
                onClick={handleEvaluationSubmit}
                disabled={isSubmittingEval}
                className='bg-purple-600 hover:bg-purple-700'
              >
                {isSubmittingEval ? 'Saving...' : 'Save Evaluation'}
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* BR76-77: Feedback Summary Modal */}
      {showFeedbackModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
          <div className='bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto'>
            <div className='p-6 border-b border-slate-200 flex justify-between items-center'>
              <h3 className='text-xl font-bold text-slate-900'>Send Feedback Summary</h3>
              <button
                onClick={() => setShowFeedbackModal(false)}
                className='text-slate-400 hover:text-slate-600 transition-colors'
              >
                <X size={20} />
              </button>
            </div>
            
            <div className='p-6 space-y-4'>
              <div>
                <label className='block text-sm font-medium text-slate-700 mb-2'>
                  Feedback Summary for {student.name}
                </label>
                <textarea
                  value={feedbackSummary}
                  onChange={(e) => setFeedbackSummary(e.target.value)}
                  rows={7}
                  placeholder="Provide an overview of the student's performance... (minimum 50 characters)"
                  className='w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none'
                />
                {/* BR76: Show sanitized length */}
                <div className='flex items-center justify-between text-xs mt-1'>
                  <span className={`${
                    sanitizedFeedbackLength < 50 ? 'text-red-600 font-medium' :
                    sanitizedFeedbackLength < 60 ? 'text-yellow-600' :
                    'text-green-600'
                  }`}>
                    {sanitizedFeedbackLength < 50 && '❌ '}
                    {sanitizedFeedbackLength >= 50 && sanitizedFeedbackLength < 60 && '⚠️ '}
                    {sanitizedFeedbackLength >= 60 && '✅ '}
                    {sanitizedFeedbackLength} characters (minimum 50 required)
                    {sanitizedFeedbackLength < 50 && ` - need ${50 - sanitizedFeedbackLength} more`}
                  </span>
                  {feedbackSummary.length !== sanitizedFeedbackLength && (
                    <span className='text-slate-400 text-xs'>
                      Raw: {feedbackSummary.length}
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className='p-6 border-t border-slate-200 flex justify-end gap-3'>
              <Button
                variant='outline'
                onClick={() => setShowFeedbackModal(false)}
                disabled={isSubmittingFeedback}
              >
                Cancel
              </Button>
              <Button
                onClick={handleFeedbackSubmit}
                disabled={isSubmittingFeedback || feedbackSummary.trim().length < 50}
                className='bg-teal-600 hover:bg-teal-700'
              >
                {isSubmittingFeedback ? 'Sending...' : 'Send Feedback Summary'}
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {/* BR78-79: Comment on Attempt Modal */}
      {showCommentModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
          <div className='bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto'>
            <div className='p-6 border-b border-slate-200 flex justify-between items-center'>
              <h3 className='text-xl font-bold text-slate-900'>Add Comment on Attempt</h3>
              <button
                onClick={() => setShowCommentModal(false)}
                className='text-slate-400 hover:text-slate-600 transition-colors'
              >
                <X size={20} />
              </button>
            </div>
            
            <div className='p-6 space-y-4'>
              {/* BR79: Show 24-hour edit window status */}
              {isEditingComment && commentCreatedAt && (
                <div className={`p-3 rounded-lg border ${
                  isWithin24Hours(commentCreatedAt)
                    ? 'bg-green-50 border-green-200'
                    : 'bg-red-50 border-red-200'
                }`}>
                  {isWithin24Hours(commentCreatedAt) ? (
                    <div className='flex items-start gap-2'>
                      <Clock className='text-green-600 mt-0.5' size={16} />
                      <div className='flex-1'>
                        <p className='text-sm font-medium text-green-900'>
                          ✅ Edit window open
                        </p>
                        <p className='text-xs text-green-700 mt-1'>
                          Time remaining: <span className='font-semibold'>{calculateRemainingTime(commentCreatedAt)}</span>
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className='flex items-start gap-2'>
                      <Clock className='text-red-600 mt-0.5' size={16} />
                      <div className='flex-1'>
                        <p className='text-sm font-medium text-red-900'>
                          🔒 Edit window expired
                        </p>
                        <p className='text-xs text-red-700 mt-1'>
                          BR79: Comments can only be edited within 24 hours of posting
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
              
              <div>
                <label className='block text-sm font-medium text-slate-700 mb-2'>
                  Comment
                </label>
                <textarea
                  value={attemptComment}
                  onChange={(e) => setAttemptComment(e.target.value)}
                  maxLength={2000}
                  rows={6}
                  placeholder='Add your comment on this attempt...'
                  className='w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none'
                />
                {/* BR78: Show sanitized length */}
                <div className='flex items-center justify-between text-xs mt-1'>
                  <span className={`${
                    sanitizedAttemptCommentLength > 1500 ? 'text-red-600 font-medium' : 
                    sanitizedAttemptCommentLength > 1400 ? 'text-yellow-600' :
                    'text-slate-500'
                  }`}>
                    {sanitizedAttemptCommentLength > 1500 && '❌ '}
                    {sanitizedAttemptCommentLength > 1400 && sanitizedAttemptCommentLength <= 1500 && '⚠️ '}
                    {sanitizedAttemptCommentLength}/1500 characters (after HTML removal)
                    {sanitizedAttemptCommentLength > 1500 && ` - exceeds by ${sanitizedAttemptCommentLength - 1500}`}
                  </span>
                  {attemptComment.length !== sanitizedAttemptCommentLength && (
                    <span className='text-slate-400 text-xs'>
                      Raw: {attemptComment.length}
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <div className='p-6 border-t border-slate-200 flex justify-end gap-3'>
              <Button
                variant='outline'
                onClick={() => setShowCommentModal(false)}
                disabled={isSubmittingComment}
              >
                Cancel
              </Button>
              <Button
                onClick={handleCommentSubmit}
                disabled={isSubmittingComment || attemptComment.trim().length === 0}
                className='bg-teal-600 hover:bg-teal-700'
              >
                {isSubmittingComment ? 'Saving...' : 'Add Comment'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentDetailPage;
