// ========== CLIENT DATA ==========
export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  memberSince: string;
  plan: string;
  status: "active" | "inactive" | "pending";
  nextSession: string;
  assignedPT: string;
}

export const clients: Client[] = [
  {
    id: "c1",
    name: "João Silva",
    email: "joao.silva@email.com",
    phone: "+351 912 345 678",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    memberSince: "2024-03-15",
    plan: "Premium",
    status: "active",
    nextSession: "2026-04-01 09:00",
    assignedPT: "Carlos Mendes",
  },
  {
    id: "c2",
    name: "Ana Costa",
    email: "ana.costa@email.com",
    phone: "+351 923 456 789",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    memberSince: "2024-06-20",
    plan: "Standard",
    status: "active",
    nextSession: "2026-04-01 10:30",
    assignedPT: "Maria Ferreira",
  },
  {
    id: "c3",
    name: "Pedro Santos",
    email: "pedro.santos@email.com",
    phone: "+351 934 567 890",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    memberSince: "2025-01-10",
    plan: "Premium",
    status: "active",
    nextSession: "2026-04-02 14:00",
    assignedPT: "Carlos Mendes",
  },
  {
    id: "c4",
    name: "Sofia Oliveira",
    email: "sofia.oliveira@email.com",
    phone: "+351 945 678 901",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    memberSince: "2025-05-01",
    plan: "Basic",
    status: "inactive",
    nextSession: "-",
    assignedPT: "Maria Ferreira",
  },
  {
    id: "c5",
    name: "Miguel Rodrigues",
    email: "miguel.rodrigues@email.com",
    phone: "+351 956 789 012",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    memberSince: "2025-09-15",
    plan: "Premium",
    status: "active",
    nextSession: "2026-04-01 16:00",
    assignedPT: "Carlos Mendes",
  },
  {
    id: "c6",
    name: "Beatriz Almeida",
    email: "beatriz.almeida@email.com",
    phone: "+351 967 890 123",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    memberSince: "2026-01-05",
    plan: "Standard",
    status: "pending",
    nextSession: "2026-04-03 11:00",
    assignedPT: "Maria Ferreira",
  },
];

// ========== TRAINING PLANS ==========
export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  videoId?: string;
}

export interface TrainingDay {
  id: string;
  date: string;
  type: string;
  title: string;
  exercises: Exercise[];
  completed: boolean;
  notes?: string;
}

export const trainingPlans: TrainingDay[] = [
  {
    id: "t1",
    date: "2026-03-28",
    type: "Chest & Triceps",
    title: "Upper Body Push",
    exercises: [
      { name: "Bench Press", sets: 4, reps: "8-10", rest: "90s" },
      { name: "Incline Dumbbell Press", sets: 3, reps: "10-12", rest: "60s" },
      { name: "Cable Flyes", sets: 3, reps: "12-15", rest: "60s" },
      { name: "Tricep Dips", sets: 3, reps: "10-12", rest: "60s" },
      { name: "Overhead Tricep Extension", sets: 3, reps: "12-15", rest: "45s" },
    ],
    completed: true,
    notes: "Great session! Increased bench press by 2.5kg",
  },
  {
    id: "t2",
    date: "2026-03-29",
    type: "Back & Biceps",
    title: "Upper Body Pull",
    exercises: [
      { name: "Deadlift", sets: 4, reps: "6-8", rest: "120s" },
      { name: "Pull-Ups", sets: 4, reps: "8-10", rest: "90s" },
      { name: "Barbell Row", sets: 3, reps: "10-12", rest: "60s" },
      { name: "Face Pulls", sets: 3, reps: "15-20", rest: "45s" },
      { name: "Barbell Curl", sets: 3, reps: "10-12", rest: "60s" },
    ],
    completed: true,
  },
  {
    id: "t3",
    date: "2026-03-30",
    type: "Rest Day",
    title: "Active Recovery",
    exercises: [
      { name: "Light Stretching", sets: 1, reps: "15 min", rest: "-" },
      { name: "Foam Rolling", sets: 1, reps: "10 min", rest: "-" },
    ],
    completed: true,
  },
  {
    id: "t4",
    date: "2026-03-31",
    type: "Legs",
    title: "Lower Body Power",
    exercises: [
      { name: "Barbell Squat", sets: 4, reps: "8-10", rest: "120s" },
      { name: "Romanian Deadlift", sets: 3, reps: "10-12", rest: "90s" },
      { name: "Leg Press", sets: 3, reps: "12-15", rest: "60s" },
      { name: "Walking Lunges", sets: 3, reps: "12 each", rest: "60s" },
      { name: "Calf Raises", sets: 4, reps: "15-20", rest: "45s" },
    ],
    completed: false,
  },
  {
    id: "t5",
    date: "2026-04-01",
    type: "Shoulders & Abs",
    title: "Shoulders & Core",
    exercises: [
      { name: "Overhead Press", sets: 4, reps: "8-10", rest: "90s" },
      { name: "Lateral Raises", sets: 3, reps: "12-15", rest: "45s" },
      { name: "Rear Delt Flyes", sets: 3, reps: "15-20", rest: "45s" },
      { name: "Plank", sets: 3, reps: "60s", rest: "30s" },
      { name: "Cable Crunches", sets: 3, reps: "15-20", rest: "45s" },
    ],
    completed: false,
  },
  {
    id: "t6",
    date: "2026-04-02",
    type: "Full Body",
    title: "Full Body Strength",
    exercises: [
      { name: "Clean and Press", sets: 4, reps: "6-8", rest: "120s" },
      { name: "Front Squat", sets: 3, reps: "8-10", rest: "90s" },
      { name: "Dumbbell Row", sets: 3, reps: "10-12", rest: "60s" },
      { name: "Push-Ups", sets: 3, reps: "15-20", rest: "45s" },
      { name: "Farmer Walks", sets: 3, reps: "40m", rest: "60s" },
    ],
    completed: false,
  },
];

// ========== MEASUREMENTS & PROGRESS ==========
export interface Measurement {
  date: string;
  weight: number;
  bodyFat: number;
  muscleMass: number;
  chest: number;
  waist: number;
  hips: number;
  arms: number;
  thighs: number;
}

export const measurements: Measurement[] = [
  { date: "2025-10-01", weight: 85.0, bodyFat: 22.0, muscleMass: 38.5, chest: 102, waist: 88, hips: 100, arms: 34, thighs: 58 },
  { date: "2025-11-01", weight: 83.5, bodyFat: 21.0, muscleMass: 39.0, chest: 103, waist: 86, hips: 99, arms: 34.5, thighs: 58.5 },
  { date: "2025-12-01", weight: 82.0, bodyFat: 19.8, muscleMass: 39.8, chest: 104, waist: 84, hips: 98, arms: 35, thighs: 59 },
  { date: "2026-01-01", weight: 81.0, bodyFat: 18.5, muscleMass: 40.2, chest: 105, waist: 82, hips: 97, arms: 35.5, thighs: 59.5 },
  { date: "2026-02-01", weight: 80.0, bodyFat: 17.2, muscleMass: 41.0, chest: 106, waist: 81, hips: 96, arms: 36, thighs: 60 },
  { date: "2026-03-01", weight: 79.0, bodyFat: 16.0, muscleMass: 41.5, chest: 107, waist: 80, hips: 96, arms: 36.5, thighs: 60.5 },
];

// ========== VIDEO CONTENT ==========
export interface VideoContent {
  id: string;
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

export const videoContent: VideoContent[] = [
  {
    id: "v1",
    title: "Perfect Bench Press Form",
    category: "Chest",
    duration: "8:30",
    thumbnail: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=250&fit=crop",
    description: "Learn the correct bench press technique to maximize chest activation and prevent injuries.",
    difficulty: "Beginner",
  },
  {
    id: "v2",
    title: "Deadlift Masterclass",
    category: "Back",
    duration: "12:45",
    thumbnail: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&h=250&fit=crop",
    description: "Complete guide to conventional and sumo deadlift variations with proper form cues.",
    difficulty: "Intermediate",
  },
  {
    id: "v3",
    title: "Squat Deep Dive",
    category: "Legs",
    duration: "10:20",
    thumbnail: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&h=250&fit=crop",
    description: "Everything you need to know about barbell squats — stance, depth, and breathing.",
    difficulty: "Beginner",
  },
  {
    id: "v4",
    title: "Advanced Pull-Up Variations",
    category: "Back",
    duration: "7:15",
    thumbnail: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?w=400&h=250&fit=crop",
    description: "From strict pull-ups to muscle-ups: progressive overload techniques for back development.",
    difficulty: "Advanced",
  },
  {
    id: "v5",
    title: "Shoulder Mobility Routine",
    category: "Mobility",
    duration: "15:00",
    thumbnail: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=250&fit=crop",
    description: "Essential shoulder mobility exercises for injury prevention and better overhead pressing.",
    difficulty: "Beginner",
  },
  {
    id: "v6",
    title: "HIIT Full Body Workout",
    category: "Cardio",
    duration: "20:00",
    thumbnail: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?w=400&h=250&fit=crop",
    description: "High-intensity interval training session for maximum fat burn and cardiovascular fitness.",
    difficulty: "Intermediate",
  },
  {
    id: "v7",
    title: "Core Strength Foundation",
    category: "Core",
    duration: "11:30",
    thumbnail: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop",
    description: "Build a strong core with these fundamental exercises for stability and performance.",
    difficulty: "Beginner",
  },
  {
    id: "v8",
    title: "Olympic Lifting Basics",
    category: "Olympic",
    duration: "18:00",
    thumbnail: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&h=250&fit=crop",
    description: "Introduction to clean and jerk and snatch techniques for explosive power development.",
    difficulty: "Advanced",
  },
];

// ========== CALENDAR / SESSIONS ==========
export interface Session {
  id: string;
  date: string;
  time: string;
  type: string;
  trainer: string;
  client: string;
  status: "confirmed" | "pending" | "cancelled";
  duration: string;
}

export const sessions: Session[] = [
  { id: "s1", date: "2026-03-31", time: "09:00", type: "Personal Training", trainer: "Carlos Mendes", client: "João Silva", status: "confirmed", duration: "60 min" },
  { id: "s2", date: "2026-03-31", time: "10:30", type: "Group Class - CrossFit", trainer: "Maria Ferreira", client: "Ana Costa", status: "confirmed", duration: "45 min" },
  { id: "s3", date: "2026-03-31", time: "14:00", type: "Body Assessment", trainer: "Carlos Mendes", client: "Pedro Santos", status: "pending", duration: "30 min" },
  { id: "s4", date: "2026-04-01", time: "09:00", type: "Personal Training", trainer: "Carlos Mendes", client: "João Silva", status: "confirmed", duration: "60 min" },
  { id: "s5", date: "2026-04-01", time: "11:00", type: "Personal Training", trainer: "Maria Ferreira", client: "Beatriz Almeida", status: "confirmed", duration: "60 min" },
  { id: "s6", date: "2026-04-01", time: "16:00", type: "Group Class - Yoga", trainer: "Maria Ferreira", client: "Sofia Oliveira", status: "pending", duration: "60 min" },
  { id: "s7", date: "2026-04-02", time: "10:00", type: "Personal Training", trainer: "Carlos Mendes", client: "Miguel Rodrigues", status: "confirmed", duration: "60 min" },
  { id: "s8", date: "2026-04-02", time: "14:00", type: "Body Assessment", trainer: "Carlos Mendes", client: "Pedro Santos", status: "confirmed", duration: "30 min" },
  { id: "s9", date: "2026-04-03", time: "09:00", type: "Group Class - Spinning", trainer: "Maria Ferreira", client: "Ana Costa", status: "confirmed", duration: "45 min" },
  { id: "s10", date: "2026-04-03", time: "15:00", type: "Personal Training", trainer: "Carlos Mendes", client: "João Silva", status: "pending", duration: "60 min" },
];

// ========== STAFF TASKS ==========
export interface Task {
  id: string;
  title: string;
  description: string;
  assignee: string;
  priority: "high" | "medium" | "low";
  status: "todo" | "in_progress" | "done";
  dueDate: string;
  category: string;
}

export const tasks: Task[] = [
  { id: "tk1", title: "Update client training plans", description: "Review and update Q2 training plans for all premium clients", assignee: "Carlos Mendes", priority: "high", status: "in_progress", dueDate: "2026-04-01", category: "Training" },
  { id: "tk2", title: "Equipment maintenance check", description: "Monthly inspection of all cardio and strength equipment", assignee: "Staff", priority: "high", status: "todo", dueDate: "2026-04-03", category: "Maintenance" },
  { id: "tk3", title: "New member onboarding", description: "Schedule initial assessments for 3 new members", assignee: "Maria Ferreira", priority: "medium", status: "todo", dueDate: "2026-04-02", category: "Operations" },
  { id: "tk4", title: "Social media content", description: "Prepare posts for April fitness challenge campaign", assignee: "Staff", priority: "medium", status: "in_progress", dueDate: "2026-04-05", category: "Marketing" },
  { id: "tk5", title: "Class schedule update", description: "Publish updated group class schedule for April", assignee: "Maria Ferreira", priority: "high", status: "done", dueDate: "2026-03-30", category: "Operations" },
  { id: "tk6", title: "Inventory order", description: "Order new resistance bands and yoga mats", assignee: "Staff", priority: "low", status: "todo", dueDate: "2026-04-07", category: "Supplies" },
  { id: "tk7", title: "Client progress reports", description: "Generate monthly progress reports for all active clients", assignee: "Carlos Mendes", priority: "medium", status: "todo", dueDate: "2026-04-05", category: "Training" },
];

// ========== COMMUNICATIONS / CAMPAIGNS ==========
export interface Campaign {
  id: string;
  title: string;
  message: string;
  type: "promotion" | "announcement" | "reminder";
  sentDate: string;
  recipients: number;
  openRate: number;
  status: "sent" | "draft" | "scheduled";
}

export const campaigns: Campaign[] = [
  { id: "cm1", title: "April Fitness Challenge", message: "Join our 30-day fitness challenge! Free for all members. Prizes for top 3 participants.", type: "promotion", sentDate: "2026-03-28", recipients: 150, openRate: 72, status: "sent" },
  { id: "cm2", title: "Easter Holiday Hours", message: "Please note our modified schedule for the Easter holiday weekend. Open 8AM-6PM.", type: "announcement", sentDate: "2026-03-25", recipients: 200, openRate: 85, status: "sent" },
  { id: "cm3", title: "New Group Classes", message: "We're launching Pilates and Boxing classes starting April! Limited spots available.", type: "promotion", sentDate: "2026-03-20", recipients: 200, openRate: 68, status: "sent" },
  { id: "cm4", title: "Payment Reminder - April", message: "Friendly reminder: April membership fees are due by April 5th.", type: "reminder", sentDate: "-", recipients: 45, openRate: 0, status: "scheduled" },
  { id: "cm5", title: "Summer Body Program", message: "Get ready for summer with our 8-week transformation program. Early bird discount: 20% off!", type: "promotion", sentDate: "-", recipients: 0, openRate: 0, status: "draft" },
];

export interface DirectMessage {
  id: string;
  from: string;
  to: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export const directMessages: DirectMessage[] = [
  { id: "dm1", from: "Carlos Mendes", to: "João Silva", message: "Hi João! Your new training plan is ready. Check it out in the app.", timestamp: "2026-03-31 08:30", read: true },
  { id: "dm2", from: "João Silva", to: "Carlos Mendes", message: "Thanks Carlos! I'll review it before tomorrow's session.", timestamp: "2026-03-31 09:15", read: true },
  { id: "dm3", from: "Maria Ferreira", to: "Ana Costa", message: "Great progress in today's class! Keep up the amazing work.", timestamp: "2026-03-30 18:00", read: true },
  { id: "dm4", from: "Ana Costa", to: "Maria Ferreira", message: "Thank you Maria! I feel stronger every week.", timestamp: "2026-03-30 19:30", read: false },
  { id: "dm5", from: "Carlos Mendes", to: "Pedro Santos", message: "Don't forget your body assessment tomorrow at 2 PM.", timestamp: "2026-03-31 10:00", read: false },
];

// ========== PAYMENTS ==========
export interface Payment {
  id: string;
  clientId: string;
  clientName: string;
  amount: number;
  date: string;
  dueDate: string;
  plan: string;
  status: "paid" | "pending" | "overdue";
  method: string;
}

export const payments: Payment[] = [
  { id: "p1", clientId: "c1", clientName: "João Silva", amount: 59.99, date: "2026-03-01", dueDate: "2026-03-05", plan: "Premium", status: "paid", method: "Credit Card" },
  { id: "p2", clientId: "c2", clientName: "Ana Costa", amount: 39.99, date: "2026-03-03", dueDate: "2026-03-05", plan: "Standard", status: "paid", method: "Bank Transfer" },
  { id: "p3", clientId: "c3", clientName: "Pedro Santos", amount: 59.99, date: "2026-03-02", dueDate: "2026-03-05", plan: "Premium", status: "paid", method: "MB Way" },
  { id: "p4", clientId: "c4", clientName: "Sofia Oliveira", amount: 24.99, date: "-", dueDate: "2026-03-05", plan: "Basic", status: "overdue", method: "-" },
  { id: "p5", clientId: "c5", clientName: "Miguel Rodrigues", amount: 59.99, date: "2026-03-04", dueDate: "2026-03-05", plan: "Premium", status: "paid", method: "Credit Card" },
  { id: "p6", clientId: "c6", clientName: "Beatriz Almeida", amount: 39.99, date: "-", dueDate: "2026-04-05", plan: "Standard", status: "pending", method: "-" },
  { id: "p7", clientId: "c1", clientName: "João Silva", amount: 59.99, date: "-", dueDate: "2026-04-05", plan: "Premium", status: "pending", method: "-" },
  { id: "p8", clientId: "c2", clientName: "Ana Costa", amount: 39.99, date: "-", dueDate: "2026-04-05", plan: "Standard", status: "pending", method: "-" },
  { id: "p9", clientId: "c3", clientName: "Pedro Santos", amount: 59.99, date: "-", dueDate: "2026-04-05", plan: "Premium", status: "pending", method: "-" },
  { id: "p10", clientId: "c5", clientName: "Miguel Rodrigues", amount: 59.99, date: "-", dueDate: "2026-04-05", plan: "Premium", status: "pending", method: "-" },
];

// ========== DASHBOARD STATS ==========
export const dashboardStats = {
  totalClients: 156,
  activeClients: 132,
  monthlyRevenue: 8549.50,
  sessionsToday: 12,
  newClientsThisMonth: 8,
  attendanceRate: 87,
  pendingPayments: 12,
  overduePayments: 3,
};

export const clientDashboardStats = {
  nextSession: "Today, 09:00 - Personal Training with Carlos",
  completedWorkouts: 24,
  currentStreak: 5,
  weightChange: -6.0,
  bodyFatChange: -6.0,
  muscleMassChange: 3.0,
};
