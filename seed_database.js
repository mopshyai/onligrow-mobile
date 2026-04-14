const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://jdzcfnxsrwubebqveuxj.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpkemNmbnhzcnd1YmVicXZldXhqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYwMDg3MTYsImV4cCI6MjA5MTU4NDcxNn0.Vj71TfZbGReseTUNtqaX8zYMuU8Puumm8fj3zaSpn6w';

const supabase = createClient(supabaseUrl, supabaseKey);

async function seedDatabase() {
  console.log('🌱 Starting database seed...\n');

  try {
    // 1. BADGES
    console.log('📛 Inserting badges...');
    const { data: badges, error: badgesError } = await supabase
      .from('badges')
      .insert([
        { icon: 'military-tech', color: '#ffddb4', icon_color: '#633f00', label: 'Top Contributor', slug: 'top-contributor', min_points: 500, sort_order: 1 },
        { icon: 'psychology', color: '#c2e8ff', icon_color: '#004d67', label: 'AI Explorer', slug: 'ai-explorer', min_points: 300, sort_order: 2 },
        { icon: 'auto-awesome', color: '#e7deff', icon_color: '#4e0dcb', label: 'Streak Master', slug: 'streak-master', min_points: 200, sort_order: 3 },
        { icon: 'workspace-premium', color: '#e1e3e4', icon_color: '#7a7487', label: 'Growth Peer', slug: 'growth-peer', min_points: 100, sort_order: 4 },
        { icon: 'emoji-events', color: '#fff4c2', icon_color: '#7a5c00', label: 'Champion', slug: 'champion', min_points: 1000, sort_order: 5 },
        { icon: 'school', color: '#c2f0c2', icon_color: '#1b5e20', label: 'Scholar', slug: 'scholar', min_points: 400, sort_order: 6 },
        { icon: 'science', color: '#ffccbc', icon_color: '#bf360c', label: 'Researcher', slug: 'researcher', min_points: 600, sort_order: 7 },
        { icon: 'code', color: '#e1bee7', icon_color: '#4a148c', label: 'Code Master', slug: 'code-master', min_points: 800, sort_order: 8 }
      ])
      .select();

    if (badgesError) throw badgesError;
    console.log(`✅ Inserted ${badges.length} badges\n`);

    // 2. COMMUNITIES
    console.log('👥 Inserting communities...');
    const { data: communities, error: communitiesError } = await supabase
      .from('communities')
      .insert([
        {
          name: 'Advanced Math Seekers',
          category: 'Mathematics',
          member_count: 1240,
          cover_image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600',
          icon: 'calculate',
          icon_color: '#00526d',
          background_color: '#c2e8ff',
          description: 'A place for those who love numbers. Weekly challenges and calculus study sessions.'
        },
        {
          name: 'Biology Enthusiasts',
          category: 'Science',
          member_count: 890,
          cover_image: 'https://images.unsplash.com/photo-1530213786676-412f71420138?auto=format&fit=crop&q=80&w=600',
          icon: 'biotech',
          icon_color: '#204f38',
          background_color: '#a7f3d0',
          description: 'Explore the wonders of life. Discussions on genetics, anatomy, and ecology.'
        },
        {
          name: 'Tech Innovators',
          category: 'Computer Science',
          member_count: 2100,
          cover_image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600',
          icon: 'code',
          icon_color: '#531ad0',
          background_color: '#e7deff',
          description: 'Coding help, hackathon teammates, and the latest in AI and software engineering.'
        },
        {
          name: 'Literature Club',
          category: 'Arts & Humanities',
          member_count: 450,
          cover_image: 'https://images.unsplash.com/photo-1474932430478-367d16b99031?auto=format&fit=crop&q=80&w=600',
          icon: 'menu-book',
          icon_color: '#633f00',
          background_color: '#ffddb4',
          description: 'Book discussions, creative writing workshops, and poetry slams.'
        },
        {
          name: 'Physics Lab',
          category: 'Science',
          member_count: 680,
          cover_image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&q=80&w=600',
          icon: 'science',
          icon_color: '#004d67',
          background_color: '#c2e8ff',
          description: 'From quantum mechanics to astrophysics. Experiment together and solve problems.'
        },
        {
          name: 'Debate Society',
          category: 'Arts & Humanities',
          member_count: 320,
          cover_image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=600',
          icon: 'forum',
          icon_color: '#7a5c00',
          background_color: '#fff4c2',
          description: 'Sharpen your argumentation skills. Weekly debates on current affairs and philosophy.'
        },
        {
          name: 'Chemistry Circle',
          category: 'Science',
          member_count: 540,
          cover_image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&q=80&w=600',
          icon: 'biotech',
          icon_color: '#bf360c',
          background_color: '#ffccbc',
          description: 'Reactions, compounds, and lab experiments. Share your chemistry passion here.'
        },
        {
          name: 'Robotics Team',
          category: 'Computer Science',
          member_count: 780,
          cover_image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600',
          icon: 'precision-manufacturing',
          icon_color: '#4a148c',
          background_color: '#e1bee7',
          description: 'Build robots, compete in challenges, and learn automation and AI integration.'
        }
      ])
      .select();

    if (communitiesError) throw communitiesError;
    console.log(`✅ Inserted ${communities.length} communities\n`);

    // 3. CONTENT RESOURCES
    console.log('📚 Inserting content resources...');
    const { data: resources, error: resourcesError } = await supabase
      .from('content_resources')
      .insert([
        { title: 'Introduction to Calculus', resource_type: 'Video Course', icon: 'play-circle', color: '#c2e8ff', icon_color: '#00526d', points_value: 50, sort_order: 1 },
        { title: 'Python Programming Basics', resource_type: 'Interactive Tutorial', icon: 'code', color: '#e7deff', icon_color: '#531ad0', points_value: 75, sort_order: 2 },
        { title: 'World History: Ancient Civilizations', resource_type: 'Article Series', icon: 'menu-book', color: '#ffddb4', icon_color: '#633f00', points_value: 40, sort_order: 3 },
        { title: 'Chemistry Lab Safety Guide', resource_type: 'PDF Document', icon: 'science', color: '#ffccbc', icon_color: '#bf360c', points_value: 30, sort_order: 4 },
        { title: 'Creative Writing Workshop', resource_type: 'Live Session', icon: 'edit', color: '#fff4c2', icon_color: '#7a5c00', points_value: 60, sort_order: 5 },
        { title: 'Data Structures & Algorithms', resource_type: 'Video Course', icon: 'storage', color: '#e1bee7', icon_color: '#4a148c', points_value: 100, sort_order: 6 },
        { title: 'Biology: Cell Structure', resource_type: 'Interactive Module', icon: 'biotech', color: '#a7f3d0', icon_color: '#204f38', points_value: 55, sort_order: 7 },
        { title: 'Public Speaking Masterclass', resource_type: 'Video Course', icon: 'record-voice-over', color: '#ffddb4', icon_color: '#633f00', points_value: 70, sort_order: 8 },
        { title: 'Physics: Newton\'s Laws', resource_type: 'Simulation', icon: 'science', color: '#c2e8ff', icon_color: '#004d67', points_value: 65, sort_order: 9 },
        { title: 'Web Development Bootcamp', resource_type: 'Interactive Tutorial', icon: 'language', color: '#e7deff', icon_color: '#531ad0', points_value: 120, sort_order: 10 },
        { title: 'Statistics for Beginners', resource_type: 'Article Series', icon: 'bar-chart', color: '#c2e8ff', icon_color: '#00526d', points_value: 45, sort_order: 11 },
        { title: 'Environmental Science', resource_type: 'Documentary', icon: 'eco', color: '#a7f3d0', icon_color: '#204f38', points_value: 50, sort_order: 12 },
        { title: 'Machine Learning Fundamentals', resource_type: 'Video Course', icon: 'psychology', color: '#e1bee7', icon_color: '#4a148c', points_value: 150, sort_order: 13 },
        { title: 'Shakespeare: Complete Works', resource_type: 'eBook', icon: 'menu-book', color: '#ffddb4', icon_color: '#633f00', points_value: 80, sort_order: 14 },
        { title: 'Organic Chemistry Reactions', resource_type: 'Interactive Module', icon: 'biotech', color: '#ffccbc', icon_color: '#bf360c', points_value: 90, sort_order: 15 }
      ])
      .select();

    if (resourcesError) throw resourcesError;
    console.log(`✅ Inserted ${resources.length} content resources\n`);

    // 4. TIMETABLE SESSIONS
    console.log('📅 Inserting timetable sessions...');
    const { data: timetable, error: timetableError } = await supabase
      .from('timetable_sessions')
      .insert([
        {
          time_label: '9:00 AM',
          subject: 'Advanced Physics',
          location: 'Room 402, Block B',
          location_icon: 'location-on',
          teacher_name: 'Dr. Sarah Mills',
          teacher_subtitle: 'Quantum Mechanics',
          teacher_avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4F7muJ3_AE25mMhts2ot_4tYzm5qJDKmL9Lc8ZnsNIP5igWMMAm2VloyNUuiYlaIxPBL43xAeIrDifrYBwjRQlNRz7Zt0c0NIYzRZieowgvYdhsqnY5aHuzr3-2T6-ilfD6c92uDjnClwW9jxOB9C8NUzWUxFqBXrjk39onuUM0C1ghkuiYFmKThOnhrEtTl8Zwqo-7Iw6IHfrkJcGHCaCc9SI0Onm2PpWzne04B-BDMyt6JjadNseTh1e8by8aTVYzpeqzgv_ME',
          tag_color: 'tertiary',
          sort_order: 1
        },
        {
          time_label: '11:00 AM',
          subject: 'Calculus III',
          location: 'Online Session',
          location_icon: 'videocam',
          teacher_name: 'Prof. James Lee',
          teacher_subtitle: 'Advanced Mathematics',
          teacher_avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjuKTXy47QLF86O7IZGMa39qocTWEDR6XaAnHFpMjYpIa5qJjnMR0ubm6fJl0H1_GqoxtFlzAOkgy9bSUsnxq483ZUAxLN5pqhxEI93l-_JCaVRsOzySGjnrFovO8HfcadyAf2BFP2m5pEkvCPvcGb2gFCcYCneQ8NpE_1kusk7WL3ZtZwoW820fP6xDtJiNB2t8oZi55YQGVhzUPzGw4R8aiEd7dDniYttEoe_cWQu7tXDjnXw69Rvkl7dIMT03pf14kF2hfGOz8',
          tag_color: 'primary',
          sort_order: 2
        },
        {
          time_label: '1:00 PM',
          subject: 'Computer Science',
          location: 'Lab 3, Tech Building',
          location_icon: 'computer',
          teacher_name: 'Ms. Rachel Kim',
          teacher_subtitle: 'Data Structures',
          teacher_avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEu1WYCXkoubbGdML7philvEaNFJe_CDJ8LRjPy8qXOotS9H9Mi3PHzvhi8jBh3HlVGhZWrAVKjsLL2_OmyW8xry4zJF6Sr6wr7AV_cdhyZcGbT6FdcVrWo2IOYiIm1UEdKLmAvGfyu3Ag889iSIili70u_EDty3N90cW9k4yBjBXgnVc13lKSanDRUsVdyco6vXQSRxK4wVPXiNKIr45LYdMLpeBs4pxv7HohT5xTB_Pr9TLdvLYDRF0o60GBzMK-xmjDbzkeEQI',
          tag_color: 'primary',
          sort_order: 3
        },
        {
          time_label: '3:00 PM',
          subject: 'English Literature',
          location: 'Room 201, Main Block',
          location_icon: 'location-on',
          teacher_name: 'Mr. David Thompson',
          teacher_subtitle: 'Modern Poetry',
          teacher_avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXZu-u3hcH4GHG2hRQ20wcSFyvYGEtVgvcLFqSaWV3OIGCLhTHQ-tJ6fErreBpLMJg4ejf5Lj69twPQ-2ztiR1fmJGx1y1B32lZpbXHEUmxZuiFofh-gwi3ntyW--WwseZV8Dc1vQNPi2D-e5J9kVoZ48HSHLHOTqbcExRWCHdwUrNx6Dcc0ogZRs3vLGHueEKgz0NMspKoBXvG2C86XRnL7WA_lJbpope_j8EXfJ9ZupKu_Q-_rB7XtasEzJnfd5nAbww-M0OVqc',
          tag_color: 'tertiary',
          sort_order: 4
        }
      ])
      .select();

    if (timetableError) throw timetableError;
    console.log(`✅ Inserted ${timetable.length} timetable sessions\n`);

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   - ${badges.length} badges`);
    console.log(`   - ${communities.length} communities`);
    console.log(`   - ${resources.length} content resources`);
    console.log(`   - ${timetable.length} timetable sessions`);
    console.log('\n✨ Your OnliGrow app is now ready with data!');

  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  }
}

seedDatabase();
