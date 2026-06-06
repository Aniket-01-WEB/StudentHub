// ============================================================
// MOCK DATA — StudentHub
// Realistic Indian student data for all sections
// ============================================================

export const mockUser = {
  id: 'usr_001',
  fullName: 'Aniket Sharma',
  email: 'aniket.sharma@gmail.com',
  avatar: null,
  college: 'IIT Delhi',
  course: 'B.Tech Computer Science',
  graduationYear: 2026,
  verified: true,
  premium: false,
  portfolioScore: 78,
  joinedDate: '2025-08-15',
};

export const mockVerification = {
  status: 'verified', // pending | under_review | verified | rejected
  collegeId: 'college_id_uploaded.jpg',
  studentPhoto: 'student_photo.jpg',
  submittedAt: '2025-08-16',
  reviewedAt: '2025-08-18',
  remarks: 'All documents verified successfully.',
};

export const mockDashboardStats = {
  totalEarnings: 12450,
  contentViews: 34520,
  studyGroupsJoined: 5,
  portfolioScore: 78,
  pendingEarnings: 2300,
  monthlyGrowth: 23,
};

export const mockNotes = [
  { id: 'n1', title: 'Data Structures & Algorithms Complete Notes', creator: 'Priya Patel', category: 'Computer Science', likes: 342, downloads: 1205, thumbnail: null, createdAt: '2025-11-10' },
  { id: 'n2', title: 'Machine Learning Fundamentals', creator: 'Rahul Verma', category: 'AI/ML', likes: 567, downloads: 2341, thumbnail: null, createdAt: '2025-10-22' },
  { id: 'n3', title: 'Operating Systems Gate Notes', creator: 'Sneha Gupta', category: 'Computer Science', likes: 890, downloads: 4532, thumbnail: null, createdAt: '2025-09-15' },
  { id: 'n4', title: 'Digital Marketing Basics', creator: 'Arjun Singh', category: 'Marketing', likes: 123, downloads: 567, thumbnail: null, createdAt: '2025-12-01' },
  { id: 'n5', title: 'Calculus III - Complete Guide', creator: 'Meera Joshi', category: 'Mathematics', likes: 234, downloads: 890, thumbnail: null, createdAt: '2025-11-28' },
  { id: 'n6', title: 'Organic Chemistry Reactions', creator: 'Vikram Reddy', category: 'Chemistry', likes: 456, downloads: 1678, thumbnail: null, createdAt: '2025-10-05' },
];

export const mockVideos = [
  { id: 'v1', title: 'React Hooks Deep Dive', creator: 'Amit Kumar', category: 'Web Development', likes: 1200, views: 15600, duration: '45:20', thumbnail: null },
  { id: 'v2', title: 'System Design Interview Prep', creator: 'Neha Sharma', category: 'Interview Prep', likes: 2300, views: 32000, duration: '1:20:15', thumbnail: null },
  { id: 'v3', title: 'Python for Data Science', creator: 'Karan Mehta', category: 'Data Science', likes: 890, views: 12300, duration: '55:00', thumbnail: null },
  { id: 'v4', title: 'Flutter App Development', creator: 'Divya Nair', category: 'Mobile Dev', likes: 567, views: 8900, duration: '38:45', thumbnail: null },
];

export const mockCodingTutorials = [
  { id: 'ct1', title: 'Build a Full-Stack Chat App', creator: 'Rohit Das', category: 'Full Stack', likes: 890, difficulty: 'Intermediate', language: 'JavaScript' },
  { id: 'ct2', title: 'Django REST API from Scratch', creator: 'Ananya Iyer', category: 'Backend', likes: 670, difficulty: 'Beginner', language: 'Python' },
  { id: 'ct3', title: 'LeetCode Top 100 Solutions', creator: 'Siddharth Rao', category: 'DSA', likes: 2100, difficulty: 'Advanced', language: 'C++' },
  { id: 'ct4', title: 'AWS Lambda Serverless Guide', creator: 'Pooja Bansal', category: 'Cloud', likes: 450, difficulty: 'Intermediate', language: 'Node.js' },
];

export const mockAIChatMessages = [
  { id: 'm1', role: 'user', content: 'Explain binary search tree in simple terms' },
  { id: 'm2', role: 'assistant', content: 'A Binary Search Tree (BST) is like an organized library! Imagine each book has a number. The first book you place becomes the root. Every new book goes left if its number is smaller, or right if its number is larger. This makes finding any book super fast — you just keep going left or right until you find it. The time complexity is O(log n) on average!' },
  { id: 'm3', role: 'user', content: 'What is the worst case complexity?' },
  { id: 'm4', role: 'assistant', content: 'Great question! The worst case is O(n), which happens when the tree becomes a straight line (called a skewed tree). Imagine inserting numbers 1, 2, 3, 4, 5 in order — each goes to the right, creating a linked list. To avoid this, we use balanced BSTs like AVL trees or Red-Black trees that automatically rebalance themselves.' },
];

export const mockEarnings = {
  available: 8750,
  lifetime: 12450,
  pending: 2300,
  currency: '₹',
};

export const mockTransactions = [
  { id: 't1', date: '2025-12-15', amount: 1500, source: 'Notes Download - DSA Complete Notes', status: 'completed', type: 'credit' },
  { id: 't2', date: '2025-12-12', amount: 3000, source: 'Project - E-commerce Dashboard', status: 'completed', type: 'credit' },
  { id: 't3', date: '2025-12-10', amount: 2000, source: 'Withdrawal to UPI', status: 'completed', type: 'debit' },
  { id: 't4', date: '2025-12-08', amount: 800, source: 'Tutorial Views Revenue', status: 'completed', type: 'credit' },
  { id: 't5', date: '2025-12-05', amount: 500, source: 'Video Content Revenue', status: 'pending', type: 'credit' },
  { id: 't6', date: '2025-12-01', amount: 1200, source: 'Notes Download - ML Guide', status: 'completed', type: 'credit' },
  { id: 't7', date: '2025-11-28', amount: 5000, source: 'Withdrawal to Bank', status: 'completed', type: 'debit' },
  { id: 't8', date: '2025-11-25', amount: 1800, source: 'Project - Mobile App UI', status: 'pending', type: 'credit' },
];

export const mockStudyGroups = [
  { id: 'sg1', name: 'GATE 2026 Preparation', members: 234, subject: 'Computer Science', description: 'Collaborative GATE prep group for CS students', avatar: null, isJoined: true },
  { id: 'sg2', name: 'Web Dev Wizards', members: 156, subject: 'Web Development', description: 'Learn and build web projects together', avatar: null, isJoined: true },
  { id: 'sg3', name: 'ML Research Circle', members: 89, subject: 'Machine Learning', description: 'Discuss latest ML papers and implementations', avatar: null, isJoined: false },
  { id: 'sg4', name: 'Startup Founders Club', members: 312, subject: 'Entrepreneurship', description: 'Connect with student entrepreneurs', avatar: null, isJoined: false },
  { id: 'sg5', name: 'Competitive Programming', members: 445, subject: 'DSA', description: 'Daily coding challenges and contest prep', avatar: null, isJoined: true },
  { id: 'sg6', name: 'Design Thinkers', members: 78, subject: 'UI/UX Design', description: 'Learn design principles and build portfolios', avatar: null, isJoined: false },
];

export const mockGroupMessages = [
  { id: 'gm1', user: 'Priya Patel', avatar: null, message: 'Has anyone solved the DP problem from yesterday\'s contest?', time: '2 hours ago', likes: 5 },
  { id: 'gm2', user: 'Rahul Verma', avatar: null, message: 'Yes! The key insight is to use memoization with a 2D array. I can share my approach.', time: '1 hour ago', likes: 12 },
  { id: 'gm3', user: 'Sneha Gupta', avatar: null, message: 'Can someone explain the time complexity analysis? I got TLE on the last test case.', time: '45 min ago', likes: 3 },
  { id: 'gm4', user: 'Amit Kumar', avatar: null, message: 'The optimal solution uses O(n*m) time and O(m) space. Let me write it up.', time: '30 min ago', likes: 8 },
];

export const mockProjects = [
  { id: 'p1', title: 'E-Commerce Mobile App', company: 'TechStart India', budget: '₹15,000 - ₹25,000', duration: '2-3 weeks', skills: ['React Native', 'Node.js', 'MongoDB'], description: 'Build a complete e-commerce mobile app with payment integration', applicants: 12, level: 'Intermediate' },
  { id: 'p2', title: 'AI Chatbot for Customer Support', company: 'DataVerse AI', budget: '₹20,000 - ₹35,000', duration: '3-4 weeks', skills: ['Python', 'NLP', 'FastAPI', 'React'], description: 'Develop an AI-powered chatbot for automated customer support', applicants: 8, level: 'Advanced' },
  { id: 'p3', title: 'Portfolio Website Redesign', company: 'CreativeHub', budget: '₹5,000 - ₹10,000', duration: '1 week', skills: ['HTML', 'CSS', 'JavaScript', 'Figma'], description: 'Redesign a creative agency portfolio with modern aesthetics', applicants: 23, level: 'Beginner' },
  { id: 'p4', title: 'Dashboard Analytics Platform', company: 'FinTrack Solutions', budget: '₹30,000 - ₹50,000', duration: '4-6 weeks', skills: ['React', 'D3.js', 'Python', 'PostgreSQL'], description: 'Build a real-time analytics dashboard for financial data', applicants: 5, level: 'Advanced' },
  { id: 'p5', title: 'Social Media Scheduler', company: 'BrandBoost', budget: '₹10,000 - ₹18,000', duration: '2 weeks', skills: ['Next.js', 'Tailwind', 'Firebase'], description: 'Create a social media post scheduling tool with analytics', applicants: 15, level: 'Intermediate' },
  { id: 'p6', title: 'Student Management System', company: 'EduTech Pro', budget: '₹8,000 - ₹15,000', duration: '2-3 weeks', skills: ['Django', 'React', 'MySQL'], description: 'Build a comprehensive student management system for colleges', applicants: 18, level: 'Intermediate' },
];

export const mockProfile = {
  ...mockUser,
  about: 'Passionate full-stack developer and open-source enthusiast. Currently pursuing B.Tech in Computer Science from IIT Delhi. Love building products that solve real problems. Active contributor to React and Node.js ecosystems.',
  skills: ['React', 'Node.js', 'Python', 'TypeScript', 'MongoDB', 'AWS', 'Docker', 'GraphQL', 'Figma', 'Git'],
  projects: [
    { id: 'pp1', title: 'EcoTrack - Carbon Footprint Tracker', description: 'A web app to track and reduce personal carbon footprint', tech: ['React', 'Node.js', 'MongoDB'], stars: 45 },
    { id: 'pp2', title: 'StudyBuddy - AI Study Planner', description: 'AI-powered study planner that creates personalized schedules', tech: ['Python', 'FastAPI', 'React'], stars: 32 },
    { id: 'pp3', title: 'DevConnect - Developer Social Network', description: 'Social platform for developers to share code and collaborate', tech: ['Next.js', 'GraphQL', 'PostgreSQL'], stars: 67 },
  ],
  achievements: [
    { id: 'a1', title: 'Top Contributor', description: 'Among top 5% content creators', icon: '🏆' },
    { id: 'a2', title: 'Hackathon Winner', description: 'Won Smart India Hackathon 2025', icon: '🥇' },
    { id: 'a3', title: 'Mentor Badge', description: 'Mentored 50+ students', icon: '🎓' },
    { id: 'a4', title: '1000+ Downloads', description: 'Content downloaded 1000+ times', icon: '📥' },
  ],
  certificates: [
    { id: 'c1', title: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: '2025-06-15' },
    { id: 'c2', title: 'Google Data Analytics', issuer: 'Google', date: '2025-03-20' },
    { id: 'c3', title: 'Meta React Developer', issuer: 'Meta', date: '2025-09-10' },
  ],
  ratings: { average: 4.7, total: 128 },
};

export const mockStudents = [
  { id: 's1', name: 'Priya Patel', college: 'NIT Trichy', course: 'B.Tech CSE', skills: ['React', 'Python', 'ML'], portfolioScore: 92, verified: true, avatar: null },
  { id: 's2', name: 'Rahul Verma', college: 'BITS Pilani', course: 'B.E. IT', skills: ['Java', 'Spring Boot', 'AWS'], portfolioScore: 85, verified: true, avatar: null },
  { id: 's3', name: 'Sneha Gupta', college: 'IIT Bombay', course: 'B.Tech CSE', skills: ['Node.js', 'React', 'MongoDB'], portfolioScore: 88, verified: true, avatar: null },
  { id: 's4', name: 'Amit Kumar', college: 'DTU Delhi', course: 'B.Tech ECE', skills: ['Embedded C', 'Python', 'IoT'], portfolioScore: 76, verified: true, avatar: null },
  { id: 's5', name: 'Divya Nair', college: 'VIT Vellore', course: 'B.Tech CSE', skills: ['Flutter', 'Dart', 'Firebase'], portfolioScore: 81, verified: true, avatar: null },
  { id: 's6', name: 'Karan Mehta', college: 'IIIT Hyderabad', course: 'B.Tech CSE', skills: ['Python', 'TensorFlow', 'NLP'], portfolioScore: 94, verified: true, avatar: null },
];

export const mockSuccessStories = [
  { id: 'ss1', name: 'Ananya Iyer', college: 'IIT Madras', story: 'Earned ₹50,000 in 3 months through project marketplace while studying.', avatar: null, earnings: '₹50,000' },
  { id: 'ss2', name: 'Vikram Reddy', college: 'NIT Warangal', story: 'Got hired at a top startup through recruiter discovery. Portfolio score of 95!', avatar: null, earnings: '₹12 LPA' },
  { id: 'ss3', name: 'Pooja Bansal', college: 'BITS Goa', story: 'My study notes got 10,000+ downloads. Now I mentor other students.', avatar: null, earnings: '₹35,000' },
];

export const mockFAQ = [
  { q: 'How does StudentHub verify students?', a: 'We verify students through their college ID and photo. Our team reviews each submission within 24-48 hours to ensure authenticity.' },
  { q: 'How can I earn money on StudentHub?', a: 'You can earn by uploading study content (notes, videos, tutorials), completing projects from the marketplace, and through content revenue sharing.' },
  { q: 'What does Premium include?', a: 'Premium (₹99/month) gives you a professional profile, recruiter visibility, access to the project marketplace, verified portfolio badge, and priority job applications.' },
  { q: 'Is StudentHub free to use?', a: 'Yes! The learning hub, content creation, study groups, and AI study assistant are completely free. Premium features are available at ₹99/month.' },
  { q: 'How do withdrawals work?', a: 'You can withdraw your earnings to your UPI ID or bank account. Minimum withdrawal amount is ₹500. Withdrawals are processed within 2-3 business days.' },
  { q: 'Can recruiters contact me directly?', a: 'Premium members are visible to recruiters who can view your portfolio and contact you directly for opportunities.' },
];

export const mockCategories = [
  'Computer Science', 'AI/ML', 'Web Development', 'Mobile Dev', 'Data Science',
  'Mathematics', 'Chemistry', 'Physics', 'Marketing', 'Design', 'Interview Prep',
  'Entrepreneurship', 'Cloud Computing', 'DevOps', 'Cybersecurity'
];

export const mockContentTypes = [
  { value: 'notes', label: 'Notes', icon: '📝' },
  { value: 'videos', label: 'Videos', icon: '🎥' },
  { value: 'tutorials', label: 'Tutorials', icon: '💻' },
  { value: 'projects', label: 'Project Explanations', icon: '🚀' },
  { value: 'exam_guides', label: 'Exam Guides', icon: '📚' },
];

export const mockEarningsChart = [
  { month: 'Jul', earnings: 1200 },
  { month: 'Aug', earnings: 1800 },
  { month: 'Sep', earnings: 2400 },
  { month: 'Oct', earnings: 1900 },
  { month: 'Nov', earnings: 3200 },
  { month: 'Dec', earnings: 2100 },
];

export const mockViewsChart = [
  { month: 'Jul', views: 2300 },
  { month: 'Aug', views: 4500 },
  { month: 'Sep', views: 6200 },
  { month: 'Oct', views: 5800 },
  { month: 'Nov', views: 8900 },
  { month: 'Dec', views: 6820 },
];
