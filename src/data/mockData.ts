export interface UserProfile {
  id: string;
  name: string;
  grade: string;
  school: string;
  avatarUri: string;
  stats: {
    attendance: string;
    assignments: number;
    modulesDone: number;
  };
  points: number;
  streak: number;
  badges: Badge[];
}

export interface Badge {
  id: string;
  icon: string;
  color: string;
  iconColor: string;
  label: string;
}

export interface TimetableSession {
  id: string;
  time: string;
  subject: string;
  location: string;
  locationIcon: string;
  teacherName: string;
  teacherSubtitle: string;
  teacherAvatar: string;
  tagColor: 'primary' | 'tertiary';
  createdBy: string | null;
  type: 'school' | 'personal';
  day?: string;
}

export interface FeedPost {
  id: string;
  authorName: string;
  authorSubtitle: string;
  authorAvatar: string;
  content: string;
  images?: string[];
  likes: number;
  comments: number;
  isLikedByMe: boolean;
  timeAgo: string;
}

export const mockUser: UserProfile = {
  id: 'u1',
  name: 'Arjun Mehta',
  grade: 'Grade 11',
  school: "St. Xavier's International",
  avatarUri: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTZp-BNVgaiCPCkqzKZ8P5JdCSut5iwQ4BN_zq6yl1g5oXSeKZ6DI5O8nRWrZDgZB4Qv2SphV3ZIabg1jjI1vJ4ppugc9YioRqSclrUvacGRr7IkUlO3PPqXrlxfKu27M1SVWtuSkj-Uj8C6MAC7u2nTlLC4ZxSKk6xeuuxYqaz5q7ePGAdrhhGKzpkBWZ_9pYLm3JmdZc9cDcBx9RaQAJvm-7INvXY7Oi8piIXxj-tlU8kK_Ajoffr_Ajp90YslPJTmwA60iZPw0",
  stats: {
    attendance: '94%',
    assignments: 128,
    modulesDone: 42,
  },
  points: 1240,
  streak: 7,
  badges: [
    { id: 'b1', icon: 'military-tech', color: '#ffddb4', iconColor: '#633f00', label: 'Top Contributor' },
    { id: 'b2', icon: 'psychology', color: '#c2e8ff', iconColor: '#004d67', label: 'AI Explorer' },
    { id: 'b3', icon: 'auto-awesome', color: '#e7deff', iconColor: '#4e0dcb', label: 'Streak Master' },
    { id: 'b4', icon: 'workspace-premium', color: '#e1e3e4', iconColor: '#7a7487', label: 'Growth Peer' },
  ],
};

export const mockTimetable: TimetableSession[] = [
  {
    id: 's1',
    time: '9:00 AM',
    subject: 'Science',
    location: 'Room 402, Block B',
    locationIcon: 'location-on',
    teacherName: 'Dr. Sarah Mills',
    teacherSubtitle: 'Advanced Physics',
    teacherAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4F7muJ3_AE25mMhts2ot_4tYzm5qJDKmL9Lc8ZnsNIP5igWMMAm2VloyNUuiYlaIxPBL43xAeIrDifrYBwjRQlNRz7Zt0c0NIYzRZieowgvYdhsqnY5aHuzr3-2T6-ilfD6c92uDjnClwW9jxOB9C8NUzWUxFqBXrjk39onuUM0C1ghkuiYFmKThOnhrEtTl8Zwqo-7Iw6IHfrkJcGHCaCc9SI0Onm2PpWzne04B-BDMyt6JjadNseTh1e8by8aTVYzpeqzgv_ME',
    tagColor: 'tertiary',
    createdBy: null,
    type: 'school'
  },
  {
    id: 's2',
    time: '11:00 AM',
    subject: 'Mathematics',
    location: 'Online Session',
    locationIcon: 'videocam',
    teacherName: 'Prof. James Lee',
    teacherSubtitle: 'Calculus III',
    teacherAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjuKTXy47QLF86O7IZGMa39qocTWEDR6XaAnHFpMjYpIa5qJjnMR0ubm6fJl0H1_GqoxtFlzAOkgy9bSUsnxq483ZUAxLN5pqhxEI93l-_JCaVRsOzySGjnrFovO8HfcadyAf2BFP2m5pEkvCPvcGb2gFCcYCneQ8NpE_1kusk7WL3ZtZwoW820fP6xDtJiNB2t8oZi55YQGVhzUPzGw4R8aiEd7dDniYttEoe_cWQu7tXDjnXw69Rvkl7dIMT03pf14kF2hfGOz8',
    tagColor: 'primary',
    createdBy: null,
    type: 'school'
  }
];

export const mockPosts: FeedPost[] = [
  {
    id: 'p1',
    authorName: 'Elena Rodriguez',
    authorSubtitle: 'Biology Department',
    timeAgo: '2h ago',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBqEYK-nH7FLLdVyv_tsa0kIQzPMQ3jt0KiHxlR-8S1KrMgmeQwTxgfsZ2qVoE3wFuwjA-VvowLefC2CprE17uCjsxSDVE8Pyw6mCtiHQjJ71rLDs2PpdUeF07a1QnneBVo3RWLg5O15pLP19rdoBkLSHWI8g9S3S1EHbAKdrxVVOyZAAmp-tjkqM3OhB-Ctw5pUROcqo4SMAcmPTlPB_OBsV5F_5Q9EvDupNI-ijeisGlM-Nq8JUrV6KIZhBVtEIfWEh2pGzGD3xE',
    content: 'Incredible session today exploring the coral reef ecosystems. Our research group just published the preliminary findings on the local biodiversity growth! 🪸✨',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDxS9DfqWkeIZif2BXDkX42gcvlOYZ_dhM45L1G0uFijCQ9cPTBrRyC88jp6nPwBhpFbjpz-OiEIIANDqeCAx42iF7q9d7u_VKS4NofIhHMOdskBmHHGXXojxT4PggyBUVZ-J7XeMEJVXBVS7jWr4iJCP9JpgLpDW_X27WiFUN9jeMCCl7OK_EoCI-UHDkbIY81NIUvtiYWMFAYeoHuseWclVeMJc5jWPKTCZ3XiXbvKV0QUmE7UHm7pjKte1bKc20iYNacK-gIz0o'],
    likes: 84,
    comments: 12,
    isLikedByMe: false
  },
  {
    id: 'p2',
    authorName: 'Marcus Chen',
    authorSubtitle: 'Computer Science',
    timeAgo: '5h ago',
    authorAvatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiZFmIXf-LdNCQZfYuwoUloP5Do4Ehrwoyhm2SigVA1w4l-gIHIiBh-ofqHwfgXB67iMKhzpUehqrU4e4U0CMyJzQtd3jHZnnjnGeh5g4q2fxuyEKMTvfiRBS2QB_XNsK4xD7wXQPsub-iHE_wCOBOyO2Tgj4j2i4U94fC_BfjD7SqeW1Z4MXuhOO3VLrFbeEIQmhRKZoegG8TaGcQjcxfUt_Sx3eXZ6M2z2iBO-J0v7YXmE5augWeEs0GKKNxj88fGSHw96VjidE',
    content: 'Just finished the hackathon weekend! Huge shoutout to the team for grinding 48 hours straight. We secured the "Innovation in Sustainability" award! 🏆💻',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtcZAcMjRyQ8Mq4Ui42Y7uMti_F8yX2kTZHgmppceoWprO6WL3-IrNoRl6mAq-Vy_4xRj3-aDILma6psZGaJ6HeMO_5e51mg42nf4ENgXgGLSXIpc4IsXOO_9l0MRcGxkjDWGQLtGO4mbx6CdyuMJyOWtMm-vWV2MU0IlDAqznaUec2Ul2TjvewW5CJ9A0hmIK19hIltBJt9IO-glY4FbH16Ce9ykgLAcvaauIHdFehNQm_iigfBMaPX5AxYRyPys9R2b0xf1PQY0',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBp8e2YAdCbkP3gQQapH8qcKXiWL3DGpiSM7SlKnDtU1HSI7UxarWKaScJH4gRq_fjbw3od_zVoC_JyEW2W5WPfrmI_oHFcjVk5fd7qYZX5Pg7DzIC0aohJWsggWRcnoH3uhagKcelsVAYRdzTaZyRiSkHndY9QTtm7DhYnGUFhQhMQjNwrcWllkp2LCTdosDcypZm5GlSBzHwT2hsAeYzIumEyElu3jlyS-h7lGj6RxcU1U3bPJz6ozZ7pUFR0LZ9TVfUEcyq6G6E'
    ],
    likes: 124,
    comments: 28,
    isLikedByMe: true
  }
];

export interface CommunityGroup {
  id: string;
  name: string;
  category: string;
  memberCount: number;
  coverImage: string;
  icon: string;
  iconColor: string;
  backgroundColor: string;
  description: string;
}

export const mockCommunities: CommunityGroup[] = [
  {
    id: 'c1',
    name: 'Advanced Math Seekers',
    category: 'Mathematics',
    memberCount: 1240,
    coverImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600',
    icon: 'calculate',
    iconColor: '#00526d',
    backgroundColor: '#c2e8ff',
    description: 'A place for those who love numbers. Weekly challenges and calculus study sessions.'
  },
  {
    id: 'c2',
    name: 'Biology Enthusiasts',
    category: 'Science',
    memberCount: 890,
    coverImage: 'https://images.unsplash.com/photo-1530213786676-412f71420138?auto=format&fit=crop&q=80&w=600',
    icon: 'biotech',
    iconColor: '#204f38',
    backgroundColor: '#a7f3d0',
    description: 'Explore the wonders of life. Discussions on genetics, anatomy, and ecology.'
  },
  {
    id: 'c3',
    name: 'Tech Innovators',
    category: 'Computer Science',
    memberCount: 2100,
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600',
    icon: 'code',
    iconColor: '#531ad0',
    backgroundColor: '#e7deff',
    description: 'Coding help, hackathon teammates, and the latest in AI and software engineering.'
  },
  {
    id: 'c4',
    name: 'Literature Club',
    category: 'Arts & Humanities',
    memberCount: 450,
    coverImage: 'https://images.unsplash.com/photo-1474932430478-367d16b99031?auto=format&fit=crop&q=80&w=600',
    icon: 'menu-book',
    iconColor: '#633f00',
    backgroundColor: '#ffddb4',
    description: 'Book discussions, creative writing workshops, and poetry slams.'
  }
];
