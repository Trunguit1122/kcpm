/**
 * Mock Data for LingoLab Frontend Testing
 * This file contains all mock data used across the application
 */

import type { 
  User, 
  Class, 
  Topic, 
  Prompt, 
  Attempt, 
  Score, 
  Feedback,
  LearnerProfile 
} from '@/types';

// ============ MOCK USERS ============
export const mockUsers: User[] = [
  {
    id: 'teacher-001',
    email: 'teacher@lingolab.com',
    name: 'Nguyễn Văn An',
    displayName: 'Thầy An',
    username: 'teacher_an',
    role: 'teacher',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher1',
    uiLanguage: 'vi',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'teacher-002',
    email: 'teacher2@lingolab.com',
    name: 'Trần Thị Bình',
    displayName: 'Cô Bình',
    username: 'teacher_binh',
    role: 'teacher',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=teacher2',
    uiLanguage: 'vi',
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'learner-001',
    email: 'student1@lingolab.com',
    name: 'Lê Minh Tuấn',
    displayName: 'Tuấn Lê',
    username: 'tuan_le',
    role: 'learner',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student1',
    uiLanguage: 'vi',
    createdAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'learner-002',
    email: 'student2@lingolab.com',
    name: 'Phạm Thị Hoa',
    displayName: 'Hoa Phạm',
    username: 'hoa_pham',
    role: 'learner',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student2',
    uiLanguage: 'vi',
    createdAt: '2024-02-05T00:00:00Z',
  },
  {
    id: 'learner-003',
    email: 'student3@lingolab.com',
    name: 'Hoàng Văn Đức',
    displayName: 'Đức Hoàng',
    username: 'duc_hoang',
    role: 'learner',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student3',
    uiLanguage: 'en',
    createdAt: '2024-02-10T00:00:00Z',
  },
  {
    id: 'learner-004',
    email: 'student4@lingolab.com',
    name: 'Vũ Thị Mai',
    displayName: 'Mai Vũ',
    username: 'mai_vu',
    role: 'learner',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student4',
    uiLanguage: 'vi',
    createdAt: '2024-02-15T00:00:00Z',
  },
  {
    id: 'learner-005',
    email: 'student5@lingolab.com',
    name: 'Ngô Quang Hải',
    displayName: 'Hải Ngô',
    username: 'hai_ngo',
    role: 'learner',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=student5',
    uiLanguage: 'vi',
    createdAt: '2024-02-20T00:00:00Z',
  },
];

// ============ MOCK CLASSES ============
export const mockClasses: Class[] = [
  {
    id: 'class-001',
    name: 'IELTS Foundation A1',
    description: 'Lớp nền tảng IELTS cho người mới bắt đầu',
    code: 'IELTS-A1-2024',
    teacherId: 'teacher-001',
    teacher: mockUsers[0],
    startDate: '2024-03-01',
    endDate: '2024-06-01',
    learners: [mockUsers[2], mockUsers[3], mockUsers[4]],
    learnerCount: 3,
    maxLearners: 30,
    status: 'active',
    createdAt: '2024-02-15T00:00:00Z',
  },
  {
    id: 'class-002',
    name: 'IELTS Intermediate B1',
    description: 'Lớp IELTS trung cấp - Target 6.0',
    code: 'IELTS-B1-2024',
    teacherId: 'teacher-001',
    teacher: mockUsers[0],
    startDate: '2024-03-15',
    endDate: '2024-07-15',
    learners: [mockUsers[5], mockUsers[6]],
    learnerCount: 2,
    maxLearners: 25,
    status: 'active',
    createdAt: '2024-03-01T00:00:00Z',
  },
  {
    id: 'class-003',
    name: 'IELTS Advanced C1',
    description: 'Lớp IELTS nâng cao - Target 7.0+',
    code: 'IELTS-C1-2024',
    teacherId: 'teacher-002',
    teacher: mockUsers[1],
    startDate: '2024-04-01',
    endDate: '2024-08-01',
    learners: [mockUsers[2]],
    learnerCount: 1,
    maxLearners: 20,
    status: 'active',
    createdAt: '2024-03-15T00:00:00Z',
  },
];

// ============ MOCK TOPICS ============
export const mockTopics: Topic[] = [
  { id: 'topic-001', name: 'Education', description: 'Topics about education and learning' },
  { id: 'topic-002', name: 'Environment', description: 'Topics about environmental issues' },
  { id: 'topic-003', name: 'Technology', description: 'Topics about technology and innovation' },
  { id: 'topic-004', name: 'Health', description: 'Topics about health and wellbeing' },
  { id: 'topic-005', name: 'Work', description: 'Topics about work and career' },
  { id: 'topic-006', name: 'Travel', description: 'Topics about travel and tourism' },
  { id: 'topic-007', name: 'Society', description: 'Topics about social issues' },
  { id: 'topic-008', name: 'Culture', description: 'Topics about culture and traditions' },
];

// ============ MOCK PROMPTS ============
export const mockPrompts: Prompt[] = [
  // Speaking Prompts
  {
    id: 'prompt-001',
    title: 'Describe your hometown',
    content: 'Describe your hometown. You should say: where it is located, what it is famous for, what you like and dislike about it, and explain why it is special to you.',
    description: 'IELTS Speaking Part 2 - Hometown topic',
    skillType: 'speaking',
    difficulty: 'easy',
    prepTime: 60,
    responseTime: 120,
    topic: mockTopics[5],
    topicId: 'topic-006',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'prompt-002',
    title: 'Advantages of technology in education',
    content: 'Some people believe that technology has made education more accessible and effective. To what extent do you agree or disagree with this statement?',
    description: 'IELTS Speaking Part 3 - Technology and Education',
    skillType: 'speaking',
    difficulty: 'medium',
    prepTime: 60,
    responseTime: 180,
    topic: mockTopics[2],
    topicId: 'topic-003',
    createdAt: '2024-01-05T00:00:00Z',
  },
  {
    id: 'prompt-003',
    title: 'Environmental challenges',
    content: 'What do you think are the biggest environmental challenges facing the world today? How can individuals and governments work together to address these issues?',
    description: 'IELTS Speaking Part 3 - Environment',
    skillType: 'speaking',
    difficulty: 'hard',
    prepTime: 60,
    responseTime: 180,
    topic: mockTopics[1],
    topicId: 'topic-002',
    createdAt: '2024-01-10T00:00:00Z',
  },
  // Writing Prompts
  {
    id: 'prompt-004',
    title: 'Online learning advantages',
    content: 'Some people think that online learning is more effective than traditional classroom learning. To what extent do you agree or disagree? Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.',
    description: 'IELTS Writing Task 2 - Education',
    skillType: 'writing',
    difficulty: 'medium',
    wordLimit: 250,
    prepTime: 0,
    responseTime: 2400,
    topic: mockTopics[0],
    topicId: 'topic-001',
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'prompt-005',
    title: 'Work-life balance',
    content: 'Many people find it difficult to balance their work and personal life. What are the causes of this problem? What solutions can you suggest? Write at least 250 words.',
    description: 'IELTS Writing Task 2 - Work',
    skillType: 'writing',
    difficulty: 'medium',
    wordLimit: 250,
    prepTime: 0,
    responseTime: 2400,
    topic: mockTopics[4],
    topicId: 'topic-005',
    createdAt: '2024-01-20T00:00:00Z',
  },
  {
    id: 'prompt-006',
    title: 'Climate change solutions',
    content: 'Climate change is one of the biggest challenges facing the world today. Some people believe that individuals can do little to address this problem, while others think individual actions are essential. Discuss both views and give your own opinion. Write at least 250 words.',
    description: 'IELTS Writing Task 2 - Environment',
    skillType: 'writing',
    difficulty: 'hard',
    wordLimit: 250,
    prepTime: 0,
    responseTime: 2400,
    topic: mockTopics[1],
    topicId: 'topic-002',
    createdAt: '2024-01-25T00:00:00Z',
  },
  {
    id: 'prompt-007',
    title: 'Describe a memorable trip',
    content: 'Describe a memorable trip you have taken. You should say: where you went, who you went with, what you did there, and explain why this trip was memorable for you.',
    description: 'IELTS Speaking Part 2 - Travel',
    skillType: 'speaking',
    difficulty: 'easy',
    prepTime: 60,
    responseTime: 120,
    topic: mockTopics[5],
    topicId: 'topic-006',
    createdAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'prompt-008',
    title: 'Healthcare system improvements',
    content: 'Some people believe that governments should provide free healthcare for all citizens. Others think that individuals should be responsible for their own healthcare costs. Discuss both views and give your own opinion. Write at least 250 words.',
    description: 'IELTS Writing Task 2 - Health',
    skillType: 'writing',
    difficulty: 'hard',
    wordLimit: 250,
    prepTime: 0,
    responseTime: 2400,
    topic: mockTopics[3],
    topicId: 'topic-004',
    createdAt: '2024-02-05T00:00:00Z',
  },
];

// ============ MOCK SCORES ============
export const mockScores: Score[] = [
  {
    id: 'score-001',
    attemptId: 'attempt-001',
    skillType: 'speaking',
    overallBand: 6.5,
    confidence: 0.85,
    fluencyCoherence: 6.5,
    pronunciation: 6.0,
    lexicalResource: 7.0,
    grammaticalRange: 6.5,
    feedback: 'Good use of vocabulary and clear pronunciation. Work on fluency and reducing hesitations.',
    detailedFeedback: {
      strengths: [
        'Wide range of vocabulary related to the topic',
        'Clear pronunciation of most words',
        'Good coherence in organizing ideas'
      ],
      areasForImprovement: [
        'Reduce hesitations and pauses',
        'Work on stress and intonation patterns',
        'Practice more complex grammatical structures'
      ],
      suggestions: [
        'Practice speaking with a timer to improve fluency',
        'Listen to native speakers and mimic their intonation',
        'Record yourself and identify areas for improvement'
      ]
    },
    createdAt: '2024-03-01T10:30:00Z',
  },
  {
    id: 'score-002',
    attemptId: 'attempt-002',
    skillType: 'writing',
    overallBand: 7.0,
    confidence: 0.90,
    taskAchievement: 7.0,
    coherenceCohesion: 7.0,
    lexicalResource: 7.5,
    grammaticalRange: 6.5,
    feedback: 'Well-structured essay with good vocabulary. Minor grammatical errors.',
    detailedFeedback: {
      strengths: [
        'Clear thesis statement and well-organized paragraphs',
        'Excellent use of topic-specific vocabulary',
        'Good use of cohesive devices'
      ],
      areasForImprovement: [
        'Some grammatical errors in complex sentences',
        'Need more specific examples to support arguments',
        'Conclusion could be more impactful'
      ],
      suggestions: [
        'Review complex sentence structures',
        'Practice using concrete examples',
        'Work on summarizing key points in conclusions'
      ]
    },
    createdAt: '2024-03-05T14:45:00Z',
  },
  {
    id: 'score-003',
    attemptId: 'attempt-003',
    skillType: 'speaking',
    overallBand: 5.5,
    confidence: 0.78,
    fluencyCoherence: 5.5,
    pronunciation: 5.0,
    lexicalResource: 6.0,
    grammaticalRange: 5.5,
    feedback: 'Basic vocabulary and some pronunciation issues. Keep practicing!',
    detailedFeedback: {
      strengths: [
        'Attempts to use topic-related vocabulary',
        'Can maintain the conversation',
        'Shows understanding of the topic'
      ],
      areasForImprovement: [
        'Frequent pauses affecting fluency',
        'Pronunciation of some sounds needs work',
        'Limited range of grammatical structures'
      ],
      suggestions: [
        'Practice speaking daily for 15-20 minutes',
        'Focus on commonly mispronounced sounds',
        'Learn and practice new grammatical patterns'
      ]
    },
    createdAt: '2024-03-10T09:15:00Z',
  },
  {
    id: 'score-004',
    attemptId: 'attempt-004',
    skillType: 'writing',
    overallBand: 6.0,
    confidence: 0.82,
    taskAchievement: 6.0,
    coherenceCohesion: 6.0,
    lexicalResource: 6.0,
    grammaticalRange: 6.0,
    feedback: 'Adequate response but could be more developed. Good foundation.',
    detailedFeedback: {
      strengths: [
        'Addresses all parts of the task',
        'Logical paragraph structure',
        'Generally appropriate vocabulary'
      ],
      areasForImprovement: [
        'Ideas need more development and support',
        'Some repetition of vocabulary',
        'Occasional errors in sentence structure'
      ],
      suggestions: [
        'Expand on each main point with examples',
        'Build a wider vocabulary on common topics',
        'Practice writing complex sentences'
      ]
    },
    createdAt: '2024-03-15T16:00:00Z',
  },
  {
    id: 'score-005',
    attemptId: 'attempt-005',
    skillType: 'speaking',
    overallBand: 7.5,
    confidence: 0.92,
    fluencyCoherence: 7.5,
    pronunciation: 7.0,
    lexicalResource: 8.0,
    grammaticalRange: 7.5,
    feedback: 'Excellent performance! Natural flow and sophisticated vocabulary.',
    detailedFeedback: {
      strengths: [
        'Speaks fluently with rare hesitation',
        'Wide range of vocabulary used accurately',
        'Clear and natural pronunciation'
      ],
      areasForImprovement: [
        'Minor issues with word stress occasionally',
        'Could use even more idiomatic expressions',
        'Some minor grammatical slips in complex structures'
      ],
      suggestions: [
        'Continue exposure to native speaker content',
        'Learn more idiomatic expressions',
        'Focus on perfect accuracy in complex grammar'
      ]
    },
    createdAt: '2024-03-20T11:30:00Z',
  },
];

// ============ MOCK ATTEMPTS ============
export const mockAttempts: Attempt[] = [
  {
    id: 'attempt-001',
    learnerId: 'learner-001',
    promptId: 'prompt-001',
    skillType: 'speaking',
    status: 'scored',
    startedAt: '2024-03-01T10:00:00Z',
    submittedAt: '2024-03-01T10:05:00Z',
    scoredAt: '2024-03-01T10:30:00Z',
    createdAt: '2024-03-01T10:00:00Z',
    prompt: mockPrompts[0],
    score: mockScores[0],
  },
  {
    id: 'attempt-002',
    learnerId: 'learner-001',
    promptId: 'prompt-004',
    skillType: 'writing',
    status: 'scored',
    textContent: 'In recent years, online learning has become increasingly popular, particularly due to technological advancements and global events like the COVID-19 pandemic. While some argue that online learning is more effective than traditional classroom learning, I partially agree with this view, as both methods have their own merits.\n\nOn one hand, online learning offers several advantages. Firstly, it provides flexibility in terms of time and location. Students can access course materials and attend lectures from anywhere in the world, making education more accessible to those who cannot physically attend classes. Additionally, online platforms often offer a wide range of resources, including videos, interactive quizzes, and discussion forums, which can enhance the learning experience.\n\nOn the other hand, traditional classroom learning has its own benefits that cannot be easily replicated online. Face-to-face interaction with teachers and peers facilitates immediate feedback and clarification of doubts. Moreover, the classroom environment promotes discipline and routine, which can be particularly beneficial for younger students who may struggle with self-motivation in online settings.\n\nIn conclusion, while online learning offers convenience and accessibility, traditional classroom learning provides valuable social interaction and structure. The most effective approach may be a blend of both methods, combining the flexibility of online education with the interpersonal benefits of in-person instruction.',
    startedAt: '2024-03-05T14:00:00Z',
    submittedAt: '2024-03-05T14:40:00Z',
    scoredAt: '2024-03-05T14:45:00Z',
    createdAt: '2024-03-05T14:00:00Z',
    prompt: mockPrompts[3],
    score: mockScores[1],
  },
  {
    id: 'attempt-003',
    learnerId: 'learner-002',
    promptId: 'prompt-002',
    skillType: 'speaking',
    status: 'scored',
    startedAt: '2024-03-10T09:00:00Z',
    submittedAt: '2024-03-10T09:08:00Z',
    scoredAt: '2024-03-10T09:15:00Z',
    createdAt: '2024-03-10T09:00:00Z',
    prompt: mockPrompts[1],
    score: mockScores[2],
  },
  {
    id: 'attempt-004',
    learnerId: 'learner-002',
    promptId: 'prompt-005',
    skillType: 'writing',
    status: 'scored',
    textContent: 'Work-life balance has become a significant concern in modern society. Many individuals struggle to find equilibrium between their professional responsibilities and personal lives. This essay will examine the causes of this problem and propose some solutions.\n\nOne primary cause of work-life imbalance is the advancement of technology. With smartphones and laptops, employees are constantly connected to their work, making it difficult to disconnect even during personal time. Additionally, competitive job markets often lead to longer working hours as employees feel pressured to outperform their colleagues.\n\nAnother contributing factor is the lack of clear boundaries between work and personal life, especially with the rise of remote work. When the home becomes the office, it becomes challenging to separate professional duties from family responsibilities.\n\nTo address these issues, several solutions can be implemented. Firstly, companies should establish clear policies regarding after-hours communication and encourage employees to take regular breaks. Secondly, individuals should learn to prioritize their tasks and set boundaries between work and personal time.\n\nIn conclusion, achieving work-life balance requires effort from both employers and employees. By implementing supportive policies and practicing better time management, a healthier balance can be achieved.',
    startedAt: '2024-03-15T15:20:00Z',
    submittedAt: '2024-03-15T15:55:00Z',
    scoredAt: '2024-03-15T16:00:00Z',
    createdAt: '2024-03-15T15:20:00Z',
    prompt: mockPrompts[4],
    score: mockScores[3],
  },
  {
    id: 'attempt-005',
    learnerId: 'learner-003',
    promptId: 'prompt-003',
    skillType: 'speaking',
    status: 'scored',
    startedAt: '2024-03-20T11:00:00Z',
    submittedAt: '2024-03-20T11:10:00Z',
    scoredAt: '2024-03-20T11:30:00Z',
    createdAt: '2024-03-20T11:00:00Z',
    prompt: mockPrompts[2],
    score: mockScores[4],
  },
  {
    id: 'attempt-006',
    learnerId: 'learner-001',
    promptId: 'prompt-007',
    skillType: 'speaking',
    status: 'submitted',
    startedAt: '2024-03-25T09:00:00Z',
    submittedAt: '2024-03-25T09:05:00Z',
    createdAt: '2024-03-25T09:00:00Z',
    prompt: mockPrompts[6],
  },
  {
    id: 'attempt-007',
    learnerId: 'learner-001',
    promptId: 'prompt-006',
    skillType: 'writing',
    status: 'in_progress',
    textContent: 'Climate change is undoubtedly one of the most pressing issues of our time. There is an ongoing debate about whether individuals can make a significant difference in addressing this global challenge...',
    startedAt: '2024-03-26T10:00:00Z',
    createdAt: '2024-03-26T10:00:00Z',
    prompt: mockPrompts[5],
  },
];

// ============ MOCK FEEDBACK ============
export const mockFeedback: Feedback[] = [
  {
    id: 'feedback-001',
    attemptId: 'attempt-001',
    type: 'ai_feedback',
    content: 'Your response shows good understanding of the topic. You described your hometown with relevant details about its location, famous attractions, and your personal feelings. To improve, try to extend your answers with more specific examples and use a wider range of vocabulary.',
    createdAt: '2024-03-01T10:35:00Z',
  },
  {
    id: 'feedback-002',
    attemptId: 'attempt-001',
    authorId: 'teacher-001',
    type: 'teacher_comment',
    content: 'Excellent effort, Tuấn! I noticed you used some nice descriptive language. For your next practice, try to incorporate more idiomatic expressions and work on reducing the "um" sounds. Keep up the good work!',
    createdAt: '2024-03-01T15:00:00Z',
  },
  {
    id: 'feedback-003',
    attemptId: 'attempt-002',
    type: 'ai_feedback',
    content: 'Your essay demonstrates a clear understanding of the topic and presents a balanced view. The structure is logical with a clear introduction, body paragraphs, and conclusion. To achieve a higher band score, consider using more sophisticated vocabulary and complex sentence structures.',
    createdAt: '2024-03-05T14:50:00Z',
  },
  {
    id: 'feedback-004',
    attemptId: 'attempt-002',
    authorId: 'teacher-001',
    type: 'teacher_comment',
    content: 'Well done on this essay! Your arguments are well-developed and supported. I particularly liked your balanced approach. For improvement, try to use more specific examples from real life or current events. Also, watch out for article usage in some sentences.',
    createdAt: '2024-03-06T09:30:00Z',
  },
  {
    id: 'feedback-005',
    attemptId: 'attempt-003',
    type: 'ai_feedback',
    content: 'Your speaking response covers the main points but could benefit from more development. Focus on expanding your ideas with examples and explanations. Practice speaking at a more natural pace to improve fluency.',
    createdAt: '2024-03-10T09:20:00Z',
  },
  {
    id: 'feedback-006',
    attemptId: 'attempt-004',
    type: 'ai_feedback',
    content: 'Your essay addresses the task adequately and has a clear structure. The causes and solutions are relevant. To improve, provide more specific examples and develop your arguments further. Also, try to use a wider range of cohesive devices.',
    createdAt: '2024-03-15T16:05:00Z',
  },
  {
    id: 'feedback-007',
    attemptId: 'attempt-005',
    type: 'ai_feedback',
    content: 'Excellent speaking performance! Your fluency is impressive and you use vocabulary effectively. Your ideas are well-organized and you respond directly to all aspects of the question. Minor improvements could be made in occasional word stress.',
    createdAt: '2024-03-20T11:35:00Z',
  },
];

// ============ MOCK LEARNER PROFILES ============
export const mockLearnerProfiles: LearnerProfile[] = [
  {
    id: 'profile-001',
    userId: 'learner-001',
    targetBand: 7.0,
    currentBand: 6.5,
    nativeLanguage: 'Vietnamese',
    learningGoals: 'Achieve IELTS 7.0 for university admission in the UK',
    createdAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'profile-002',
    userId: 'learner-002',
    targetBand: 6.5,
    currentBand: 5.5,
    nativeLanguage: 'Vietnamese',
    learningGoals: 'Improve English for career advancement',
    createdAt: '2024-02-05T00:00:00Z',
  },
  {
    id: 'profile-003',
    userId: 'learner-003',
    targetBand: 8.0,
    currentBand: 7.5,
    nativeLanguage: 'Vietnamese',
    learningGoals: 'Academic research and international conferences',
    createdAt: '2024-02-10T00:00:00Z',
  },
  {
    id: 'profile-004',
    userId: 'learner-004',
    targetBand: 6.0,
    currentBand: 5.0,
    nativeLanguage: 'Vietnamese',
    learningGoals: 'Immigration requirements for Canada',
    createdAt: '2024-02-15T00:00:00Z',
  },
  {
    id: 'profile-005',
    userId: 'learner-005',
    targetBand: 7.5,
    currentBand: 6.0,
    nativeLanguage: 'Vietnamese',
    learningGoals: 'Graduate studies in Australia',
    createdAt: '2024-02-20T00:00:00Z',
  },
];

// ============ MOCK STATISTICS ============
export const mockStatistics = {
  averageBand: {
    overall: 6.3,
    speaking: 6.2,
    writing: 6.4,
    count: 50,
    bySkillType: {
      speaking: 6.2,
      writing: 6.4,
    },
  },
  scoreDistribution: [
    { band: 4.0, count: 2 },
    { band: 4.5, count: 3 },
    { band: 5.0, count: 8 },
    { band: 5.5, count: 12 },
    { band: 6.0, count: 15 },
    { band: 6.5, count: 10 },
    { band: 7.0, count: 6 },
    { band: 7.5, count: 3 },
    { band: 8.0, count: 1 },
  ],
  weeklyProgress: [
    { week: 'Week 1', speaking: 5.5, writing: 5.5 },
    { week: 'Week 2', speaking: 5.5, writing: 6.0 },
    { week: 'Week 3', speaking: 6.0, writing: 6.0 },
    { week: 'Week 4', speaking: 6.0, writing: 6.5 },
    { week: 'Week 5', speaking: 6.5, writing: 6.5 },
    { week: 'Week 6', speaking: 6.5, writing: 7.0 },
  ],
};

// ============ MOCK SCORING JOBS ============
export const mockScoringJobs = [
  {
    id: 'job-001',
    attemptId: 'attempt-006',
    status: 'processing' as const,
    priority: 1,
    retryCount: 0,
    maxRetries: 3,
    createdAt: '2024-03-25T09:05:00Z',
    startedAt: '2024-03-25T09:05:30Z',
  },
];

// Helper functions
export const getTeachers = () => mockUsers.filter(u => u.role === 'teacher');
export const getLearners = () => mockUsers.filter(u => u.role === 'learner');
export const getUserById = (id: string) => mockUsers.find(u => u.id === id);
export const getClassById = (id: string) => mockClasses.find(c => c.id === id);
export const getPromptById = (id: string) => mockPrompts.find(p => p.id === id);
export const getAttemptById = (id: string) => mockAttempts.find(a => a.id === id);
export const getScoreByAttemptId = (attemptId: string) => mockScores.find(s => s.attemptId === attemptId);
export const getFeedbackByAttemptId = (attemptId: string) => mockFeedback.filter(f => f.attemptId === attemptId);
export const getAttemptsByLearnerId = (learnerId: string) => mockAttempts.filter(a => a.learnerId === learnerId);
export const getClassesByTeacherId = (teacherId: string) => mockClasses.filter(c => c.teacherId === teacherId);
