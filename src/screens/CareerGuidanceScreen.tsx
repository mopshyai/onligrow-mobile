import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { generatePDF } from 'react-native-html-to-pdf';
import Share from 'react-native-share';
import Animated, {
  FadeInDown,
  SlideInRight,
  SlideOutLeft,
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useAppGlobalState } from '../state/AppContext';
import {
  insertCertificate,
  saveCareerQuizResult,
  fetchLatestCareerResult,
  mergeSavedCareerScores,
  insertCareerReport,
  notifyParentCareerResult,
} from '../services/onligrowApi';
import { buildCareerReportHtml } from '../utils/careerReportHtml';

// ─── Types ───────────────────────────────────────────────────────────────

type Category =
  | 'engineer'
  | 'doctor'
  | 'artist'
  | 'business'
  | 'scientist'
  | 'teacher'
  | 'civilservice'
  | 'sports'
  | 'designer'
  | 'ai_engineer'
  | 'data_scientist'
  | 'content_creator'
  | 'lawyer'
  | 'finance_ca'
  | 'psychologist';

interface Option {
  text: string;
  emoji: string;
  scores: Partial<Record<Category, number>>;
}

interface Question {
  id: number;
  text: string;
  subtext: string;
  options: Option[];
}

interface CareerResult {
  key: Category;
  name: string;
  icon: string;
  color: string;
  bg: string;
  tagline: string;
  description: string;
  subjects: string[];
  traits: string[];
  exams?: string;
  match: number;
  emoji?: string;
  onligrowModules?: string[];
  streamRecommendation?: string;
  gradeRoadmap?: Record<string, string>;
}

// ─── Career Data ─────────────────────────────────────────────────────────

const CAREERS: Record<Category, CareerResult> = {
  engineer: {
    key: 'engineer',
    name: 'Engineer & Technologist',
    icon: 'precision-manufacturing',
    color: '#531ad0',
    bg: '#e7deff',
    tagline: 'You love building things that work!',
    description:
      'You enjoy figuring out how things work and creating solutions. From building bridges to writing code, you want to make ideas real.',
    subjects: ['Mathematics', 'Physics', 'Computer Science'],
    traits: ['Problem Solver', 'Logical Thinker', 'Builder'],
    exams: 'JEE Main / JEE Advanced',
    match: 0,
  },
  doctor: {
    key: 'doctor',
    name: 'Doctor & Healthcare Hero',
    icon: 'medical-services',
    color: '#d32f2f',
    bg: '#fdd',
    tagline: 'You care about healing people!',
    description:
      'You have a deep empathy for others and a curiosity about the human body. You want to make people healthy and save lives.',
    subjects: ['Biology', 'Chemistry', 'Physics'],
    traits: ['Compassionate', 'Detail-Oriented', 'Patient'],
    exams: 'NEET',
    match: 0,
  },
  artist: {
    key: 'artist',
    name: 'Artist & Creative Mind',
    icon: 'palette',
    color: '#e91e63',
    bg: '#fce4ec',
    tagline: 'You see the world differently!',
    description:
      'You express yourself through art, music, or writing. You believe creativity can change the world and inspire others.',
    subjects: ['Fine Arts', 'Literature', 'Music'],
    traits: ['Creative', 'Expressive', 'Imaginative'],
    match: 0,
  },
  business: {
    key: 'business',
    name: 'Business Leader & Entrepreneur',
    icon: 'trending-up',
    color: '#835500',
    bg: '#ffddb4',
    tagline: 'You have big plans!',
    description:
      'You love organizing, selling ideas, and building things from scratch. One day you might start your own company!',
    subjects: ['Mathematics', 'Economics', 'Accountancy'],
    traits: ['Leader', 'Risk-Taker', 'Strategic'],
    exams: 'CAT / CUET',
    match: 0,
  },
  scientist: {
    key: 'scientist',
    name: 'Scientist & Researcher',
    icon: 'biotech',
    color: '#00695c',
    bg: '#b2dfdb',
    tagline: 'You ask "Why?" about everything!',
    description:
      'Your curiosity never stops. You want to discover new things about the universe — from atoms to galaxies.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    traits: ['Curious', 'Analytical', 'Patient'],
    exams: 'JEE / NEET / KVPY',
    match: 0,
  },
  teacher: {
    key: 'teacher',
    name: 'Teacher & Mentor',
    icon: 'school',
    color: '#1565c0',
    bg: '#bbdefb',
    tagline: 'You love helping others learn!',
    description:
      'You have a gift for explaining things clearly and making learning fun. You could shape the minds of millions of students.',
    subjects: ['All Subjects', 'Pedagogy', 'Language'],
    traits: ['Patient', 'Empathetic', 'Great Communicator'],
    exams: 'CTET / B.Ed Entrance',
    match: 0,
  },
  civilservice: {
    key: 'civilservice',
    name: 'Civil Services & IAS Officer',
    icon: 'account-balance',
    color: '#bf360c',
    bg: '#ffe0b2',
    tagline: 'You want to serve the nation!',
    description:
      'You believe in making a difference at the highest level. From policy to governance, you want to lead and serve India.',
    subjects: ['History', 'Political Science', 'Geography'],
    traits: ['Dedicated', 'Disciplined', 'Leadership'],
    exams: 'UPSC Civil Services',
    match: 0,
  },
  sports: {
    key: 'sports',
    name: 'Sports & Fitness Champion',
    icon: 'sports-cricket',
    color: '#2e7d32',
    bg: '#c8e6c9',
    tagline: 'You were born to compete!',
    description:
      'You have natural athletic ability and a competitive spirit. Whether cricket, kabaddi, or athletics — you shine on the field.',
    subjects: ['Physical Education', 'Biology', 'Nutrition'],
    traits: ['Competitive', 'Disciplined', 'Energetic'],
    match: 0,
  },
  designer: {
    key: 'designer',
    name: 'Designer & Architect',
    icon: 'architecture',
    color: '#00526d',
    bg: '#c2e8ff',
    tagline: 'You make things look amazing!',
    description:
      'You have an eye for beauty and function. From buildings to apps, you create designs that are both beautiful and useful.',
    subjects: ['Mathematics', 'Art', 'Computer Science'],
    traits: ['Visual Thinker', 'Perfectionist', 'Innovative'],
    exams: 'NID / NATA / JEE (B.Arch)',
    match: 0,
  },
  ai_engineer: {
    key: 'ai_engineer',
    name: 'AI Engineer & Builder',
    icon: 'smart-toy',
    color: '#6C3FE8',
    bg: '#ede7ff',
    tagline: 'Building the intelligence that runs the world!',
    description:
      'You design and build AI systems — from machine learning models to intelligent apps. This is the most in-demand career of the next decade.',
    subjects: ['Mathematics', 'Computer Science', 'Physics', 'Statistics'],
    traits: ['Logical', 'Curious', 'Problem-solver', 'Detail-oriented'],
    exams: 'JEE Main / Advanced, BITSAT, CUET (CS)',
    match: 0,
    emoji: '🤖',
    onligrowModules: ['M1 AI & Technology', 'M5 Competitions', 'M4 Business & Freelancing'],
    streamRecommendation: 'PCM',
    gradeRoadmap: {
      '8': 'Start with no-code AI tools in OnliGrow M1. Build your first chatbot.',
      '9': 'Learn Python basics. Join OnliGrow Olympiad AI track.',
      '10': 'Focus PCM stream. Start JEE foundation. GitHub portfolio begins.',
      '11': 'Deep learning projects. Smart India Hackathon. Kaggle competitions.',
      '12': 'JEE preparation. AI capstone project. IIT/NIT target list finalised.',
    },
  },
  data_scientist: {
    key: 'data_scientist',
    name: 'Data Scientist & Analyst',
    icon: 'analytics',
    color: '#0EA5E9',
    bg: '#e0f2fe',
    tagline: 'Turning numbers into decisions that matter!',
    description:
      'You find patterns in data that others miss. Companies pay top salaries for people who can turn raw data into clear business decisions.',
    subjects: ['Mathematics', 'Statistics', 'Economics', 'Computer Science'],
    traits: ['Analytical', 'Patient', 'Curious', 'Detail-oriented'],
    exams: 'JEE Main, CUET, ISI Entrance, CMI Entrance',
    match: 0,
    emoji: '📊',
    onligrowModules: ['M1 AI & Technology', 'M4 Business & Freelancing', 'M6 Digital Tools'],
    streamRecommendation: 'PCM',
    gradeRoadmap: {
      '8': 'Learn Excel and Google Sheets deeply. Understand basic statistics.',
      '9': 'Python and Kaggle introduction in OnliGrow M1.',
      '10': 'PCM stream. Start statistics concepts. First data project.',
      '11': 'Kaggle competitions. Python pandas and matplotlib. Portfolio project.',
      '12': 'Target ISI/CMI or IIT Statistics. Final data science portfolio submission.',
    },
  },
  content_creator: {
    key: 'content_creator',
    name: 'Content Creator & Digital Influencer',
    icon: 'video-camera-front',
    color: '#F5A623',
    bg: '#fef3c7',
    tagline: 'Your voice. Your audience. Your business!',
    description:
      'You build audiences and create content that connects, educates, or entertains. In 2026, this is a fully professional career with real income from Day 1.',
    subjects: ['English', 'Fine Arts', 'Business Studies', 'Mass Communication'],
    traits: ['Creative', 'Expressive', 'Persistent', 'Entrepreneurial'],
    exams: 'CUET (Mass Comm), IIMC Entrance, XIC Entrance, Symbiosis SET',
    match: 0,
    emoji: '🎬',
    onligrowModules: ['M3 English & Life Skills', 'M4 Business & Freelancing', 'M6 Digital Tools'],
    streamRecommendation: 'Humanities or Commerce',
    gradeRoadmap: {
      '8': 'Start a YouTube or Instagram page on any topic you love. Canva for design.',
      '9': 'Learn video editing. Personal branding basics in OnliGrow M3.',
      '10': 'First monetisation attempt. Fiverr profile for design/writing.',
      '11': 'Real client projects. Build portfolio of 10+ published pieces.',
      '12': 'Apply to mass comm colleges. Portfolio-based admission prep.',
    },
  },
  lawyer: {
    key: 'lawyer',
    name: 'Lawyer & Legal Professional',
    icon: 'gavel',
    color: '#1E293B',
    bg: '#e2e8f0',
    tagline: 'The person who makes sense of the rules!',
    description:
      'You argue, protect, and build systems of justice. Law is one of the most respected and high-earning professions in India — and CLAT is fully achievable.',
    subjects: ['Political Science', 'History', 'English', 'Economics'],
    traits: ['Argumentative', 'Logical', 'Principled', 'Well-read'],
    exams: 'CLAT, AILET, LSAT India, MH CET Law',
    match: 0,
    emoji: '⚖️',
    onligrowModules: ['M3 English & Life Skills', 'M2 Career Guidance', 'M5 Competitions'],
    streamRecommendation: 'Humanities or PCM',
    gradeRoadmap: {
      '8': 'Start debating seriously. MUN participation in OnliGrow M5.',
      '9': 'Read newspapers daily. Structured debate in OnliGrow M3.',
      '10': 'Humanities stream strongly recommended. CLAT awareness begins.',
      '11': 'CLAT foundation coaching. Moot court practice. Essay competitions.',
      '12': 'CLAT preparation sprint. NLU target list. Personal statement writing.',
    },
  },
  finance_ca: {
    key: 'finance_ca',
    name: 'Finance Professional & CA',
    icon: 'account-balance-wallet',
    color: '#059669',
    bg: '#d1fae5',
    tagline: 'The person every business cannot survive without!',
    description:
      'Chartered Accountants and finance professionals run the financial engine of every company in India. Respected, stable, and highly paid.',
    subjects: ['Accountancy', 'Mathematics', 'Business Studies', 'Economics'],
    traits: ['Precise', 'Trustworthy', 'Analytical', 'Patient'],
    exams: 'CA Foundation, CUET (Commerce), CAT (MBA Finance), CFA',
    match: 0,
    emoji: '💰',
    onligrowModules: ['M4 Business & Freelancing', 'M2 Career Guidance', 'M6 Digital Tools'],
    streamRecommendation: 'Commerce',
    gradeRoadmap: {
      '8': 'Learn financial literacy fundamentals in OnliGrow M4.',
      '9': 'Understand profit, loss, budgeting. Personal finance project.',
      '10': 'Commerce stream. Accountancy focus. CA Foundation awareness.',
      '11': 'CA Foundation registration possible. Tally, Excel, financial modelling.',
      '12': 'CA Foundation exam after Grade 12 boards. Articleship planning.',
    },
  },
  psychologist: {
    key: 'psychologist',
    name: 'Psychologist & Counsellor',
    icon: 'self-improvement',
    color: '#7C3AED',
    bg: '#ede9fe',
    tagline: 'Understanding minds. Changing lives.',
    description:
      "You help people understand themselves and navigate life's hardest moments. One of the fastest-growing professions in post-COVID India.",
    subjects: ['Biology', 'Psychology', 'Sociology', 'English'],
    traits: ['Empathetic', 'Patient', 'Good listener', 'Observant'],
    exams: 'CUET (Psychology), DU Entrance, BHU Entrance, Christ University Entrance',
    match: 0,
    emoji: '🧠',
    onligrowModules: ['M2 Career Guidance', 'M3 English & Life Skills', 'M5 Competitions'],
    streamRecommendation: 'Humanities or PCB',
    gradeRoadmap: {
      '8': 'Explore career counselling sessions in OnliGrow M2.',
      '9': 'Read books on human behaviour. Active listening practice.',
      '10': 'Humanities or PCB stream. Psychology as elective if available.',
      '11': 'CUET preparation. Volunteer work. Research project on mental health.',
      '12': 'CUET Psychology application. Delhi University / Christ University shortlist.',
    },
  },
};

// ─── Questions ────────────────────────────────────────────────────────────

const questions: Question[] = [
  {
    id: 1,
    text: 'When you have free time, what do you enjoy doing most?',
    subtext: 'Pick what feels most natural to you',
    options: [
      {
        text: 'Building things with blocks, circuits, or gadgets',
        emoji: '🔧',
        scores: { engineer: 3, ai_engineer: 2, data_scientist: 1 },
      },
      {
        text: 'Reading about how the body works or watching health videos',
        emoji: '💊',
        scores: { doctor: 3, psychologist: 1 },
      },
      {
        text: 'Drawing, painting, singing, or making music',
        emoji: '🎨',
        scores: { artist: 2, content_creator: 2 },
      },
      {
        text: 'Playing sports, kabaddi, cricket, or running around',
        emoji: '🏏',
        scores: { sports: 3 },
      },
    ],
  },
  {
    id: 2,
    text: 'Which school subject do you like the most?',
    subtext: 'The one you actually look forward to!',
    options: [
      {
        text: 'Mathematics — I love solving problems',
        emoji: '📐',
        scores: {
          engineer: 2,
          business: 1,
          data_scientist: 2,
          finance_ca: 1,
          ai_engineer: 1,
        },
      },
      {
        text: 'Science / Biology — the human body and nature fascinate me',
        emoji: '🔬',
        scores: { doctor: 2, scientist: 2, psychologist: 1 },
      },
      {
        text: 'Language / Arts — I enjoy expressing myself',
        emoji: '📚',
        scores: { artist: 2, teacher: 1, content_creator: 2 },
      },
      {
        text: 'Social Studies / Civics — how our country runs is interesting',
        emoji: '🏛️',
        scores: { civilservice: 2, teacher: 1, lawyer: 2 },
      },
    ],
  },
  {
    id: 3,
    text: 'When you face a problem, what do you usually do?',
    subtext: 'Be honest — what comes naturally?',
    options: [
      {
        text: 'Break it into small steps and solve it logically',
        emoji: '🧩',
        scores: { engineer: 2, scientist: 1, ai_engineer: 2, data_scientist: 2 },
      },
      {
        text: 'Think about who it affects and how to help them',
        emoji: '❤️',
        scores: { doctor: 2, teacher: 1, psychologist: 2 },
      },
      {
        text: 'Come up with a creative or unusual idea',
        emoji: '💡',
        scores: { artist: 2, designer: 1, content_creator: 1 },
      },
      {
        text: 'Make a plan, organize people, and get it done!',
        emoji: '📋',
        scores: { business: 2, civilservice: 1, finance_ca: 1, lawyer: 1 },
      },
    ],
  },
  {
    id: 4,
    text: 'In a group project, what role do you naturally take?',
    subtext: 'Think about your last group project',
    options: [
      {
        text: 'The one who designs and builds the model or presentation',
        emoji: '🏗️',
        scores: { designer: 2, engineer: 1, ai_engineer: 1, content_creator: 1 },
      },
      {
        text: 'The one who researches and finds all the facts',
        emoji: '🔍',
        scores: { scientist: 2, doctor: 1, data_scientist: 2 },
      },
      {
        text: 'The one who leads the group and assigns tasks',
        emoji: '👑',
        scores: { business: 2, civilservice: 1, lawyer: 1, finance_ca: 1 },
      },
      {
        text: 'The one who helps everyone understand and present',
        emoji: '🎤',
        scores: { teacher: 2, artist: 1, psychologist: 1 },
      },
    ],
  },
  {
    id: 5,
    text: 'If you could become famous for one thing, what would it be?',
    subtext: 'Dream big — no wrong answers!',
    options: [
      {
        text: 'Inventing something that changes how people live',
        emoji: '🚀',
        scores: { engineer: 2, scientist: 1, ai_engineer: 2 },
      },
      {
        text: 'Saving lives and making people healthy',
        emoji: '🩺',
        scores: { doctor: 2, psychologist: 1 },
      },
      {
        text: 'Creating art, music, or stories that inspire millions',
        emoji: '🎭',
        scores: { artist: 2, content_creator: 2 },
      },
      {
        text: 'Leading the country and making important decisions',
        emoji: '🇮🇳',
        scores: { civilservice: 2, business: 1, lawyer: 1 },
      },
    ],
  },
  {
    id: 6,
    text: 'What sounds like the best weekend plan?',
    subtext: 'Choose what excites you the most',
    options: [
      {
        text: 'Going to a science fair or robotics competition',
        emoji: '🤖',
        scores: { engineer: 1, scientist: 2, ai_engineer: 2, data_scientist: 1 },
      },
      {
        text: 'Volunteering at a hospital or first-aid camp',
        emoji: '🏥',
        scores: { doctor: 2, psychologist: 1 },
      },
      {
        text: 'Attending an art workshop or dance class',
        emoji: '💃',
        scores: { artist: 2, designer: 1, content_creator: 2 },
      },
      {
        text: 'Playing in a sports tournament with friends',
        emoji: '⚽',
        scores: { sports: 3 },
      },
    ],
  },
  {
    id: 7,
    text: 'What type of YouTube videos do you watch the most?',
    subtext: 'Your watch history says a lot!',
    options: [
      {
        text: 'Tech reviews, coding tutorials, or "How It\'s Made"',
        emoji: '💻',
        scores: { engineer: 2, ai_engineer: 2, data_scientist: 1 },
      },
      {
        text: 'Science experiments or space documentaries',
        emoji: '🌌',
        scores: { scientist: 2, data_scientist: 2 },
      },
      {
        text: 'Art tutorials, music covers, or dance videos',
        emoji: '🎵',
        scores: { artist: 1, designer: 1, content_creator: 3 },
      },
      {
        text: 'Business stories or motivational talks',
        emoji: '📈',
        scores: { business: 2, civilservice: 1, finance_ca: 2, lawyer: 1 },
      },
    ],
  },
  {
    id: 8,
    text: 'Your friend is feeling sad. What do you do?',
    subtext: 'Everyone has their own way of caring',
    options: [
      {
        text: 'Find out why and suggest a practical solution',
        emoji: '🤔',
        scores: { engineer: 1, doctor: 1, data_scientist: 1, lawyer: 1 },
      },
      {
        text: 'Listen carefully and give kind advice',
        emoji: '👂',
        scores: { teacher: 2, doctor: 1, psychologist: 3 },
      },
      {
        text: 'Make them laugh with a funny drawing or song',
        emoji: '😄',
        scores: { artist: 2, content_creator: 2 },
      },
      {
        text: 'Organize a group game or activity to cheer them up',
        emoji: '🎉',
        scores: { sports: 2, business: 1, finance_ca: 1 },
      },
    ],
  },
  {
    id: 9,
    text: 'If you could have a superpower, which would you choose?',
    subtext: 'This reveals what matters to you most',
    options: [
      {
        text: 'The ability to build anything I can imagine',
        emoji: '⚡',
        scores: { engineer: 2, designer: 1, ai_engineer: 2 },
      },
      {
        text: 'The power to heal anyone who is sick or hurt',
        emoji: '✨',
        scores: { doctor: 2, psychologist: 1 },
      },
      {
        text: 'The ability to speak every language in the world',
        emoji: '🗣️',
        scores: { teacher: 2, civilservice: 1, lawyer: 2 },
      },
      {
        text: 'Super speed and strength — unbeatable!',
        emoji: '💪',
        scores: { sports: 3 },
      },
    ],
  },
  {
    id: 10,
    text: 'What excites you most about growing up?',
    subtext: 'Close your eyes and imagine your future',
    options: [
      {
        text: 'Creating new technology or apps that millions use',
        emoji: '📱',
        scores: { engineer: 1, designer: 1, ai_engineer: 3 },
      },
      {
        text: 'Making discoveries in science or exploring space',
        emoji: '🔭',
        scores: { scientist: 2, data_scientist: 2 },
      },
      {
        text: 'Starting my own company or business',
        emoji: '🏢',
        scores: { business: 2, finance_ca: 2, content_creator: 1 },
      },
      {
        text: 'Serving my country and helping communities grow',
        emoji: '🇮🇳',
        scores: { civilservice: 2, teacher: 1, lawyer: 1, psychologist: 1 },
      },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────

const SCREEN_WIDTH = Dimensions.get('window').width;

type Scores = Record<Category, number>;

const emptyScores = (): Scores => ({
  engineer: 0,
  doctor: 0,
  artist: 0,
  business: 0,
  scientist: 0,
  teacher: 0,
  civilservice: 0,
  sports: 0,
  designer: 0,
  ai_engineer: 0,
  data_scientist: 0,
  content_creator: 0,
  lawyer: 0,
  finance_ca: 0,
  psychologist: 0,
});

const RETAKE_LOCK_MS = 90 * 24 * 60 * 60 * 1000;

const DEFAULT_ONLI_MODULES: Record<Category, string[]> = {
  engineer: ['M1 AI & Technology', 'M5 Competitions', 'M4 Business & Freelancing'],
  doctor: ['M2 Career Guidance', 'M5 Competitions', 'M3 English & Life Skills'],
  artist: ['M3 English & Life Skills', 'M4 Business & Freelancing', 'M5 Competitions'],
  business: ['M4 Business & Freelancing', 'M2 Career Guidance', 'M6 Digital Tools'],
  scientist: ['M1 AI & Technology', 'M5 Competitions', 'M2 Career Guidance'],
  teacher: ['M3 English & Life Skills', 'M2 Career Guidance', 'M5 Competitions'],
  civilservice: ['M2 Career Guidance', 'M3 English & Life Skills', 'M5 Competitions'],
  sports: ['M5 Competitions', 'M2 Career Guidance', 'M3 English & Life Skills'],
  designer: ['M1 AI & Technology', 'M6 Digital Tools', 'M4 Business & Freelancing'],
  ai_engineer: ['M1 AI & Technology', 'M5 Competitions', 'M4 Business & Freelancing'],
  data_scientist: ['M1 AI & Technology', 'M4 Business & Freelancing', 'M6 Digital Tools'],
  content_creator: ['M3 English & Life Skills', 'M4 Business & Freelancing', 'M6 Digital Tools'],
  lawyer: ['M3 English & Life Skills', 'M2 Career Guidance', 'M5 Competitions'],
  finance_ca: ['M4 Business & Freelancing', 'M2 Career Guidance', 'M6 Digital Tools'],
  psychologist: ['M2 Career Guidance', 'M3 English & Life Skills', 'M5 Competitions'],
};

function parseGradeNum(grade: string | null | undefined): number | null {
  if (!grade?.trim()) return null;
  const m = grade.match(/(\d{1,2})/);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  if (n < 1 || n > 12) return null;
  return n;
}

function gradeKeyForRoadmap(gradeNum: number | null): string {
  if (gradeNum == null) return '10';
  return String(Math.min(12, Math.max(8, gradeNum)));
}

function onliModulesFor(c: CareerResult): string[] {
  if (c.onligrowModules?.length) return c.onligrowModules;
  return DEFAULT_ONLI_MODULES[c.key];
}

function thisYearStepFor(c: CareerResult, gradeNum: number | null): string {
  const gk = gradeKeyForRoadmap(gradeNum);
  const step = c.gradeRoadmap?.[gk] ?? c.gradeRoadmap?.['10'];
  if (step) return step;
  return `Explore ${c.name.split('&')[0]?.trim() ?? 'this path'} through school projects and your OnliGrow modules this year.`;
}

function examTimelineFor(c: CareerResult, gradeNum: number | null): string {
  const g = gradeNum ?? 9;
  const firstExam = c.exams?.split(',')[0]?.trim();
  if (!firstExam) {
    return 'Map entrance timelines with OnliGrow M2 — set milestone targets by Grade 11.';
  }
  if (g <= 8) {
    return `Build foundations now; add structured awareness for ${firstExam} from Grade 9 onward.`;
  }
  if (g <= 10) {
    return `Start structured planning for ${c.exams} across Grades 10–11; add mock tests by Grade 11–12.`;
  }
  return `Intensive prep window for ${c.exams} — focus mocks, revision sprints, and counselling check-ins.`;
}

function getTopCareers(scores: Scores): CareerResult[] {
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  if (total === 0) {
    return [CAREERS.engineer, CAREERS.doctor, CAREERS.artist];
  }
  return (Object.keys(scores) as Category[])
    .map((key) => ({
      key,
      match: Math.round((scores[key] / total) * 100),
    }))
    .sort((a, b) => b.match - a.match)
    .slice(0, 3)
    .map(({ key, match }) => ({ ...CAREERS[key], match }));
}

// ─── Component ────────────────────────────────────────────────────────────

type Phase = 'intro' | 'quiz' | 'result';

type CareerQuizRow = NonNullable<Awaited<ReturnType<typeof fetchLatestCareerResult>>>;

type LockState = {
  loading: boolean;
  last: CareerQuizRow | null;
  locked: boolean;
  daysLeft: number;
};

export const CareerGuidanceScreen = ({ navigation }: any) => {
  const { addPoints, userId, profile } = useAppGlobalState();
  const [phase, setPhase] = useState<Phase>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Scores>(emptyScores());
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const persistedRef = useRef(false);
  const shouldPersistFreshResult = useRef(false);
  const [resultOrigin, setResultOrigin] = useState<'fresh' | 'history' | null>(null);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [lockRefreshing, setLockRefreshing] = useState(false);
  const [lockState, setLockState] = useState<LockState>({
    loading: !!userId,
    last: null,
    locked: false,
    daysLeft: 0,
  });

  const refreshLock = useCallback(async () => {
    if (!userId) {
      setLockState({ loading: false, last: null, locked: false, daysLeft: 0 });
      return;
    }
    setLockState((s) => ({ ...s, loading: true }));
    try {
      const last = await fetchLatestCareerResult(userId);
      if (!last) {
        setLockState({ loading: false, last: null, locked: false, daysLeft: 0 });
        return;
      }
      const taken = new Date(last.created_at).getTime();
      const unlockAt = taken + RETAKE_LOCK_MS;
      const locked = Date.now() < unlockAt;
      const daysLeft = locked ? Math.max(1, Math.ceil((unlockAt - Date.now()) / (24 * 60 * 60 * 1000))) : 0;
      setLockState({ loading: false, last, locked, daysLeft });
    } catch (e) {
      console.warn('career lock fetch', e);
      setLockState({ loading: false, last: null, locked: false, daysLeft: 0 });
    }
  }, [userId]);

  useEffect(() => {
    void refreshLock();
  }, [refreshLock]);

  // ─── Persist results (fresh quiz completion only) ─────────────────────
  useEffect(() => {
    if (phase !== 'result') return;
    if (!userId) {
      shouldPersistFreshResult.current = false;
      return;
    }
    if (!shouldPersistFreshResult.current) return;
    if (persistedRef.current) return;

    persistedRef.current = true;
    shouldPersistFreshResult.current = false;

    const top3 = getTopCareers(scores);
    const topName = top3[0].name;
    const assessmentDate = new Date().toISOString();

    void (async () => {
      setLockRefreshing(true);
      try {
        await saveCareerQuizResult(userId, topName, scores as any);
        await insertCertificate(userId, 'Career Discovery Quiz', `Your path: ${topName}`);
        await notifyParentCareerResult({
          studentId: userId,
          studentName: profile?.display_name?.trim() || 'Student',
          topCareer: topName,
          matchPercent: top3[0].match,
          assessmentDate,
        });
        await refreshLock();
      } catch (e) {
        console.warn('career persist', e);
      } finally {
        setLockRefreshing(false);
      }
    })();

    void addPoints(50, 'career_quiz_complete');
  }, [phase, userId, scores, addPoints, profile?.display_name, refreshLock]);

  // ─── Progress bar ─────────────────────────────────────────────────────
  const progress = useSharedValue(0);

  useEffect(() => {
    if (phase === 'quiz') {
      progress.value = withSpring(((currentQ + 1) / questions.length) * 100);
    }
  }, [currentQ, phase]);

  const animatedProgressStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%`,
  }));

  // ─── Handlers ─────────────────────────────────────────────────────────
  const handleAnswer = (opt: Option) => {
    setSelectedIdx(null);
    const newScores = { ...scores };
    for (const [cat, val] of Object.entries(opt.scores)) {
      newScores[cat as Category] = (newScores[cat as Category] || 0) + val;
    }
    setScores(newScores);

    if (currentQ < questions.length - 1) {
      setCurrentQ((q) => q + 1);
    } else {
      progress.value = withTiming(100);
      setResultOrigin('fresh');
      shouldPersistFreshResult.current = true;
      persistedRef.current = false;
      setPhase('result');
    }
  };

  const openLastResult = () => {
    const last = lockState.last;
    if (!last?.scores) return;
    const merged = mergeSavedCareerScores(last.scores);
    setScores(merged as Scores);
    persistedRef.current = true;
    shouldPersistFreshResult.current = false;
    setResultOrigin('history');
    setPhase('result');
  };

  const onDownloadPdf = async () => {
    if (!userId || pdfBusy) return;
    const top3 = getTopCareers(scores);
    setPdfBusy(true);
    const ts = Date.now();
    const verifyUrl = `https://onligrow.in/report/${userId}/${ts}`;
    const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(verifyUrl)}`;
    const studentName = profile?.display_name?.trim() || 'Student';
    const gradeLabel = profile?.grade?.trim() || '—';
    const assessmentDate = new Date().toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const examsLine =
      top3[0].exams ||
      'Discuss entrance pathways with an OnliGrow counsellor (Module M2).';

    const html = buildCareerReportHtml({
      studentName,
      gradeLabel,
      assessmentDate,
      top: { name: top3[0].name, match: top3[0].match, tagline: top3[0].tagline },
      second: { name: top3[1].name, match: top3[1].match, tagline: top3[1].tagline },
      third: { name: top3[2].name, match: top3[2].match, tagline: top3[2].tagline },
      subjects: top3[0].subjects,
      traits: top3[0].traits,
      examsLine,
      reportVerifyUrl: verifyUrl,
      qrImageUrl,
    });

    try {
      // Android: do not set directory: 'Documents'. That writes under getExternalFilesDir(),
      // which react-native-share's FileProvider does not expose (only cache + public Download).
      // Sharing then yields a null content Uri and crashes inside ClipData (Uri.getScheme on null).
      const { filePath } = await generatePDF({
        html,
        fileName: `onligrow-career-${userId.slice(0, 8)}-${ts}`,
        ...(Platform.OS === 'ios' ? { directory: 'Documents' as const } : {}),
      });

      if (!filePath || typeof filePath !== 'string') {
        Alert.alert('Career report', 'Could not create the PDF file. Please try again.');
        return;
      }

      const sharePath = filePath.startsWith('file://') ? filePath : `file://${filePath}`;
      await Share.open({
        url: sharePath,
        type: 'application/pdf',
        title: 'OnliGrow Career Report',
        subject: 'Career Report',
        filename: 'OnliGrow-Career-Report',
        failOnCancel: false,
      });
      try {
        await insertCareerReport(userId, top3[0].name, verifyUrl);
      } catch (e) {
        console.warn('career_reports insert', e);
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Could not create PDF';
      if (msg.toLowerCase().includes('cancel') || msg.toLowerCase().includes('dismiss')) return;
      Alert.alert('Career report', msg);
    } finally {
      setPdfBusy(false);
    }
  };

  const userGradeNum = parseGradeNum(profile?.grade);

  // ─── Intro Screen ─────────────────────────────────────────────────────
  if (phase === 'intro') {
    if (userId && lockState.loading) {
      return (
        <View className="flex-1 bg-background justify-center items-center px-6">
          <ActivityIndicator size="large" color="#531ad0" />
          <Text className="mt-4 text-on-surface-variant font-body text-center">Loading your quiz…</Text>
        </View>
      );
    }

    if (userId && lockState.locked && lockState.last) {
      const taken = new Date(lockState.last.created_at).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
      return (
        <View className="flex-1 bg-background justify-center items-center px-6">
          <Animated.View entering={FadeInDown.duration(600)} className="items-center w-full">
            <View className="w-28 h-28 rounded-full bg-secondary-fixed/40 items-center justify-center mb-6">
              <MaterialIcons name="lock-clock" size={56} color="#835500" />
            </View>
            <Text className="text-2xl font-headlineExtra text-on-surface text-center mb-2">
              Quiz on cooldown
            </Text>
            <Text className="text-on-surface-variant font-body text-center text-base mb-1 leading-6">
              Next quiz available in {lockState.daysLeft} day{lockState.daysLeft === 1 ? '' : 's'}.
            </Text>
            <Text className="text-on-surface-variant font-body text-center text-sm mb-8 leading-5">
              Last result: {lockState.last.top_track} · {taken}
            </Text>

            <TouchableOpacity
              activeOpacity={0.85}
              className="bg-primary w-full py-4 rounded-2xl items-center shadow-lg elevation-3 mb-3"
              onPress={openLastResult}
            >
              <Text className="font-bodyBold text-white text-lg">View last result</Text>
            </TouchableOpacity>

            <TouchableOpacity className="py-2 px-6" onPress={() => navigation.goBack()}>
              <Text className="text-on-surface-variant font-body text-sm">Back</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      );
    }

    return (
      <View className="flex-1 bg-background justify-center items-center px-6">
        <Animated.View entering={FadeInDown.duration(600)} className="items-center w-full">
          <View className="w-28 h-28 rounded-full bg-primary/15 items-center justify-center mb-6">
            <MaterialIcons name="psychology" size={56} color="#531ad0" />
          </View>
          <Text className="text-3xl font-headlineExtra text-on-surface text-center mb-2">
            Discover Your Path!
          </Text>
          <Text className="text-on-surface-variant font-body text-center text-base mb-2 leading-6">
            Answer 10 fun questions and find out what career suits you best.
          </Text>
          <Text className="text-on-surface-variant font-body text-center text-sm mb-10 leading-5">
            No right or wrong answers — just be yourself! 🎯
          </Text>

          <View className="flex-row gap-3 mb-10">
            {[
              { icon: 'timer', label: '2 min' },
              { icon: 'emoji-objects', label: '15 careers' },
              { icon: 'stars', label: '+50 OP' },
            ].map((item, i) => (
              <Animated.View
                key={i}
                entering={FadeInDown.delay(200 + i * 100).duration(400)}
                className="bg-surface-container px-4 py-3 rounded-2xl items-center gap-1"
              >
                <MaterialIcons name={item.icon as any} size={20} color="#531ad0" />
                <Text className="text-xs font-bodyBold text-on-surface">{item.label}</Text>
              </Animated.View>
            ))}
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            className="bg-primary w-full py-4 rounded-2xl items-center shadow-lg elevation-3"
            onPress={() => {
              progress.value = withTiming((1 / questions.length) * 100);
              setPhase('quiz');
            }}
          >
            <Text className="font-bodyBold text-white text-lg">Let's Go! 🚀</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="mt-4 py-2 px-6"
            onPress={() => navigation.goBack()}
          >
            <Text className="text-on-surface-variant font-body text-sm">Maybe later</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    );
  }

  // ─── Result Screen ────────────────────────────────────────────────────
  if (phase === 'result') {
    const top3 = getTopCareers(scores);

    return (
      <ScrollView
        className="flex-1 bg-background"
        contentContainerStyle={{ paddingTop: 80, paddingHorizontal: 24, paddingBottom: 60 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.duration(600)} className="items-center mb-6">
          <View className="w-24 h-24 rounded-full bg-primary/15 items-center justify-center mb-4">
            <MaterialIcons name="auto-awesome" size={48} color="#531ad0" />
          </View>
          <Text className="text-3xl font-headlineExtra text-on-surface text-center mb-1">
            Your Results Are In!
          </Text>
          {resultOrigin === 'fresh' ? (
            <View className="bg-primary/10 px-4 py-1.5 rounded-full flex-row items-center gap-1 mt-2">
              <MaterialIcons name="stars" size={16} color="#531ad0" />
              <Text className="text-primary font-bodyBold text-sm">+50 OP Earned</Text>
            </View>
          ) : (
            <Text className="text-on-surface-variant font-body text-sm mt-2 text-center">
              Previous assessment (view only until cooldown ends)
            </Text>
          )}
        </Animated.View>

        {/* Top career - hero card */}
        <Animated.View entering={FadeInDown.delay(200).duration(500)}>
          <View className="bg-primary p-6 rounded-3xl mb-6 relative overflow-hidden">
            <View className="absolute -right-4 -top-4 w-32 h-32 rounded-full bg-white/10" />
            <View className="absolute -right-8 bottom-0 w-24 h-24 rounded-full bg-white/5" />
            <View className="flex-row items-center gap-3 mb-3 z-10">
              <View className="p-2.5 rounded-xl bg-white/20">
                <MaterialIcons name={top3[0].icon as any} size={28} color="#fff" />
              </View>
              <View className="flex-1">
                <Text className="font-bodyBold text-white/70 text-xs uppercase">Best Match</Text>
                <Text className="font-headlineExtra text-white text-xl">{top3[0].name}</Text>
              </View>
              <View className="bg-white/20 px-3 py-1 rounded-full">
                <Text className="font-headlineExtra text-white text-lg">{top3[0].match}%</Text>
              </View>
            </View>
            <Text className="text-white/90 font-body text-sm mb-3 leading-5">
              {top3[0].tagline}
            </Text>
            <Text className="text-white/80 font-body text-xs leading-5">
              {top3[0].description}
            </Text>
          </View>
        </Animated.View>

        {/* #2 and #3 career cards */}
        {top3.slice(1).map((res, i) => (
          <Animated.View
            key={res.key}
            entering={FadeInDown.delay(400 + i * 200).duration(500)}
            className="mb-4"
          >
            <View className="bg-surface-container-lowest p-5 rounded-2xl flex-row items-center gap-4 border border-surface-container-high">
              <View className="p-3 rounded-xl" style={{ backgroundColor: res.bg }}>
                <MaterialIcons name={res.icon as any} size={28} color={res.color} />
              </View>
              <View className="flex-1">
                <Text className="font-bodyBold text-on-surface text-base">{res.name}</Text>
                <View className="bg-surface-container-highest h-2 rounded-full mt-2 w-full overflow-hidden">
                  <View
                    className="h-full rounded-full"
                    style={{ width: `${res.match}%`, backgroundColor: res.color }}
                  />
                </View>
              </View>
              <Text className="font-headlineExtra text-on-surface ml-2 text-lg">
                {res.match}%
              </Text>
            </View>
          </Animated.View>
        ))}

        {/* Grade 10 — stream decision */}
        {userGradeNum === 10 && top3[0].streamRecommendation && (
          <Animated.View entering={FadeInDown.delay(520).duration(500)} className="mb-6">
            <View
              className="rounded-2xl p-5 bg-surface-container-lowest"
              style={{ borderWidth: 2, borderColor: '#F5A623' }}
            >
              <View className="flex-row items-center gap-2 mb-2">
                <MaterialIcons name="warning-amber" size={22} color="#F5A623" />
                <Text className="font-bodyBold text-on-surface text-sm">CBSE Critical Decision</Text>
              </View>
              <Text className="font-headlineExtra text-on-surface text-base mb-2">Stream Decision Support</Text>
              <Text className="font-bodyBold text-primary text-sm mb-1">Recommended stream</Text>
              <Text className="font-headlineExtra text-on-surface text-lg mb-3">{top3[0].streamRecommendation}</Text>
              <Text className="text-on-surface-variant font-body text-sm leading-5 mb-3">
                Your top match ({top3[0].name}) lines up with this stream for entrance paths and subject depth.
                Discuss with your school counsellor before locking subjects.
              </Text>
              <View className="bg-secondary-fixed/30 rounded-xl px-3 py-2 border border-surface-container-high">
                <Text className="text-on-surface-variant font-body text-xs leading-5">
                  If the stream you pick at school differs from this recommendation, talk to a mentor in OnliGrow M2 —
                  some careers still stay open with the right electives.
                </Text>
              </View>
            </View>
          </Animated.View>
        )}

        {/* Roadmap — horizontal cards */}
        <Animated.View entering={FadeInDown.delay(560).duration(500)} className="mb-6">
          <Text className="font-headlineExtra text-on-surface text-lg mb-3">Your Roadmap</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, paddingRight: 8 }}
          >
            <View
              style={{ width: SCREEN_WIDTH * 0.72 }}
              className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high"
            >
              <View className="flex-row items-center gap-2 mb-2">
                <MaterialIcons name="calendar-today" size={20} color="#6C3FE8" />
                <Text className="font-bodyBold text-on-surface text-sm">This year</Text>
              </View>
              <Text className="text-on-surface-variant font-body text-sm leading-5">
                {thisYearStepFor(top3[0], userGradeNum)}
              </Text>
            </View>
            <View
              style={{ width: SCREEN_WIDTH * 0.72 }}
              className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high"
            >
              <View className="flex-row items-center gap-2 mb-2">
                <MaterialIcons name="apps" size={20} color="#6C3FE8" />
                <Text className="font-bodyBold text-on-surface text-sm">OnliGrow focus</Text>
              </View>
              <Text className="text-on-surface-variant font-body text-sm leading-5">
                {onliModulesFor(top3[0]).join(' · ')}
              </Text>
            </View>
            <View
              style={{ width: SCREEN_WIDTH * 0.72 }}
              className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container-high"
            >
              <View className="flex-row items-center gap-2 mb-2">
                <MaterialIcons name="event-note" size={20} color="#6C3FE8" />
                <Text className="font-bodyBold text-on-surface text-sm">Exam timeline</Text>
              </View>
              <Text className="text-on-surface-variant font-body text-sm leading-5">
                {examTimelineFor(top3[0], userGradeNum)}
              </Text>
            </View>
          </ScrollView>
        </Animated.View>

        {/* Career details for top match */}
        <Animated.View entering={FadeInDown.delay(800).duration(500)} className="mt-2">
          <Text className="font-headlineExtra text-on-surface text-lg mb-4">
            Your Career Blueprint
          </Text>

          {/* Subjects to focus on */}
          <View className="bg-surface-container-lowest p-5 rounded-2xl mb-4 border border-surface-container-high">
            <View className="flex-row items-center gap-2 mb-3">
              <MaterialIcons name="menu-book" size={20} color="#531ad0" />
              <Text className="font-bodyBold text-on-surface text-sm">Subjects to Focus On</Text>
            </View>
            <View className="flex-row flex-wrap gap-2">
              {top3[0].subjects.map((sub) => (
                <View key={sub} className="bg-primary/10 px-3 py-1.5 rounded-full">
                  <Text className="text-primary font-body text-sm">{sub}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Personality traits */}
          <View className="bg-surface-container-lowest p-5 rounded-2xl mb-4 border border-surface-container-high">
            <View className="flex-row items-center gap-2 mb-3">
              <MaterialIcons name="psychology" size={20} color="#531ad0" />
              <Text className="font-bodyBold text-on-surface text-sm">Your Traits</Text>
            </View>
            <View className="flex-row flex-wrap gap-2">
              {top3[0].traits.map((trait) => (
                <View key={trait} className="bg-tertiary-fixed px-3 py-1.5 rounded-full">
                  <Text className="text-on-tertiary-fixed-variant font-body text-sm">{trait}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Exams to prepare for */}
          {top3[0].exams && (
            <View className="bg-secondary-fixed/30 p-5 rounded-2xl mb-4 border border-surface-container-high">
              <View className="flex-row items-center gap-2 mb-2">
                <MaterialIcons name="school" size={20} color="#835500" />
                <Text className="font-bodyBold text-on-surface text-sm">Exams to Prepare For</Text>
              </View>
              <Text className="font-headlineExtra text-on-surface-variant text-base">
                {top3[0].exams}
              </Text>
            </View>
          )}
        </Animated.View>

        {/* PDF download */}
        <Animated.View entering={FadeInDown.delay(920).duration(400)} className="mt-2 mb-2">
          <TouchableOpacity
            activeOpacity={0.85}
            disabled={pdfBusy || !userId}
            className={`w-full py-4 rounded-2xl items-center border-2 border-primary ${pdfBusy ? 'opacity-50' : ''}`}
            onPress={() => void onDownloadPdf()}
          >
            {pdfBusy ? (
              <ActivityIndicator color="#531ad0" />
            ) : (
              <View className="flex-row items-center gap-2">
                <MaterialIcons name="picture-as-pdf" size={22} color="#531ad0" />
                <Text className="font-bodyBold text-primary text-lg">Download Career Report</Text>
              </View>
            )}
          </TouchableOpacity>
          {!userId ? (
            <Text className="text-on-surface-variant font-body text-xs text-center mt-2">Sign in to export PDF.</Text>
          ) : null}
        </Animated.View>

        {/* Action buttons */}
        <Animated.View entering={FadeInDown.delay(1000).duration(400)} className="mt-4 gap-3">
          <TouchableOpacity
            className="bg-primary w-full py-4 rounded-2xl items-center shadow-lg elevation-3"
            onPress={() => navigation.goBack()}
          >
            <Text className="font-bodyBold text-white text-lg">Back to Dashboard</Text>
          </TouchableOpacity>
          {lockState.locked || lockRefreshing ? (
            <View className="bg-surface-container-highest w-full py-4 rounded-2xl items-center px-4">
              <Text className="font-bodyBold text-on-surface-variant text-center">
                {lockRefreshing
                  ? 'Saving your result…'
                  : `Retake available in ${lockState.daysLeft} day${lockState.daysLeft === 1 ? '' : 's'}`}
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              className="bg-surface-container w-full py-4 rounded-2xl items-center"
              onPress={() => {
                setScores(emptyScores());
                setCurrentQ(0);
                setSelectedIdx(null);
                setResultOrigin(null);
                setPhase('intro');
                progress.value = 0;
                persistedRef.current = false;
                shouldPersistFreshResult.current = false;
              }}
            >
              <Text className="font-bodyBold text-on-surface text-lg">Retake Quiz</Text>
            </TouchableOpacity>
          )}
        </Animated.View>
      </ScrollView>
    );
  }

  // ─── Quiz Screen ─────────────────────────────────────────────────────
  const q = questions[currentQ];

  return (
    <View className="flex-1 bg-background pt-24 px-6 pb-12">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-6">
        <TouchableOpacity
          onPress={() => {
            if (currentQ > 0) {
              setCurrentQ((c) => c - 1);
            } else {
              setPhase('intro');
            }
          }}
          className="w-10 h-10 items-center justify-center rounded-full bg-surface-container"
        >
          <MaterialIcons name={currentQ > 0 ? 'arrow-back' : 'close'} size={24} color="#191c1d" />
        </TouchableOpacity>
        <Text className="font-headlineExtra text-lg text-on-surface">Career Quiz</Text>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="w-10 h-10 items-center justify-center rounded-full bg-surface-container"
        >
          <MaterialIcons name="close" size={24} color="#191c1d" />
        </TouchableOpacity>
      </View>

      {/* Progress */}
      <View className="mb-8">
        <View className="flex-row justify-between mb-2">
          <Text className="font-bodyBold text-on-surface-variant text-sm">
            {currentQ + 1} of {questions.length}
          </Text>
          <Text className="font-bodyBold text-primary text-sm">
            {Math.round(((currentQ + 1) / questions.length) * 100)}%
          </Text>
        </View>
        <View className="h-3 w-full bg-surface-container rounded-full overflow-hidden">
          <Animated.View className="h-full bg-primary rounded-full" style={animatedProgressStyle} />
        </View>
      </View>

      {/* Question */}
      <Animated.View
        key={q.id}
        entering={SlideInRight.duration(350)}
        exiting={SlideOutLeft.duration(350)}
        className="flex-1"
      >
        <Text className="text-xs font-bodyBold text-primary uppercase mb-2">
          Question {currentQ + 1}
        </Text>
        <Text className="text-2xl font-headlineExtra text-on-surface mb-2 leading-tight">
          {q.text}
        </Text>
        <Text className="text-on-surface-variant font-body text-sm mb-8">{q.subtext}</Text>

        <View className="gap-3">
          {q.options.map((opt, idx) => (
            <TouchableOpacity
              key={idx}
              activeOpacity={0.85}
              onPress={() => {
                setSelectedIdx(idx);
                setTimeout(() => handleAnswer(opt), 300);
              }}
              className={`p-5 rounded-2xl border-2 ${
                selectedIdx === idx
                  ? 'bg-primary/10 border-primary'
                  : 'bg-surface-container-lowest border-surface-container-high'
              }`}
            >
              <View className="flex-row items-center gap-4">
                <Text className="text-2xl">{opt.emoji}</Text>
                <Text
                  className={`font-body text-base flex-1 leading-5 ${
                    selectedIdx === idx ? 'text-primary font-bodyBold' : 'text-on-surface'
                  }`}
                >
                  {opt.text}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      {/* Step indicator dots */}
      <View className="flex-row justify-center gap-1.5 mt-6">
        {questions.map((_, i) => (
          <View
            key={i}
            className={`h-2 rounded-full ${
              i < currentQ + 1 ? 'bg-primary w-4' : 'bg-surface-container-highest w-2'
            }`}
          />
        ))}
      </View>
    </View>
  );
};