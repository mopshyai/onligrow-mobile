# 🚀 Quick Setup Guide - Run This in Supabase SQL Editor

Copy and paste this entire script into your Supabase SQL Editor and click "Run".

## Step 1: Open Supabase SQL Editor
1. Go to https://supabase.com/dashboard
2. Select your project: `jdzcfnxsrwubebqveuxj`
3. Click "SQL Editor" in the left sidebar
4. Click "New Query"

## Step 2: Copy & Paste This SQL

```sql
-- ============================================
-- ONLIGROW DATABASE SEED DATA
-- ============================================

-- 1. BADGES (8 badges)
INSERT INTO badges (icon, color, icon_color, label, slug, min_points, sort_order) VALUES
('military-tech', '#ffddb4', '#633f00', 'Top Contributor', 'top-contributor', 500, 1),
('psychology', '#c2e8ff', '#004d67', 'AI Explorer', 'ai-explorer', 300, 2),
('auto-awesome', '#e7deff', '#4e0dcb', 'Streak Master', 'streak-master', 200, 3),
('workspace-premium', '#e1e3e4', '#7a7487', 'Growth Peer', 'growth-peer', 100, 4),
('emoji-events', '#fff4c2', '#7a5c00', 'Champion', 'champion', 1000, 5),
('school', '#c2f0c2', '#1b5e20', 'Scholar', 'scholar', 400, 6),
('science', '#ffccbc', '#bf360c', 'Researcher', 'researcher', 600, 7),
('code', '#e1bee7', '#4a148c', 'Code Master', 'code-master', 800, 8);

-- 2. COMMUNITIES (8 communities)
INSERT INTO communities (name, category, member_count, cover_image, icon, icon_color, background_color, description) VALUES
('Advanced Math Seekers', 'Mathematics', 1240, 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=600', 'calculate', '#00526d', '#c2e8ff', 'A place for those who love numbers. Weekly challenges and calculus study sessions.'),
('Biology Enthusiasts', 'Science', 890, 'https://images.unsplash.com/photo-1530213786676-412f71420138?auto=format&fit=crop&q=80&w=600', 'biotech', '#204f38', '#a7f3d0', 'Explore the wonders of life. Discussions on genetics, anatomy, and ecology.'),
('Tech Innovators', 'Computer Science', 2100, 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600', 'code', '#531ad0', '#e7deff', 'Coding help, hackathon teammates, and the latest in AI and software engineering.'),
('Literature Club', 'Arts & Humanities', 450, 'https://images.unsplash.com/photo-1474932430478-367d16b99031?auto=format&fit=crop&q=80&w=600', 'menu-book', '#633f00', '#ffddb4', 'Book discussions, creative writing workshops, and poetry slams.'),
('Physics Lab', 'Science', 680, 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&q=80&w=600', 'science', '#004d67', '#c2e8ff', 'From quantum mechanics to astrophysics. Experiment together and solve problems.'),
('Debate Society', 'Arts & Humanities', 320, 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=600', 'forum', '#7a5c00', '#fff4c2', 'Sharpen your argumentation skills. Weekly debates on current affairs and philosophy.'),
('Chemistry Circle', 'Science', 540, 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&q=80&w=600', 'biotech', '#bf360c', '#ffccbc', 'Reactions, compounds, and lab experiments. Share your chemistry passion here.'),
('Robotics Team', 'Computer Science', 780, 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600', 'precision-manufacturing', '#4a148c', '#e1bee7', 'Build robots, compete in challenges, and learn automation and AI integration.');

-- 3. CONTENT RESOURCES (15 resources)
INSERT INTO content_resources (title, resource_type, icon, color, icon_color, points_value, sort_order) VALUES
('Introduction to Calculus', 'Video Course', 'play-circle', '#c2e8ff', '#00526d', 50, 1),
('Python Programming Basics', 'Interactive Tutorial', 'code', '#e7deff', '#531ad0', 75, 2),
('World History: Ancient Civilizations', 'Article Series', 'menu-book', '#ffddb4', '#633f00', 40, 3),
('Chemistry Lab Safety Guide', 'PDF Document', 'science', '#ffccbc', '#bf360c', 30, 4),
('Creative Writing Workshop', 'Live Session', 'edit', '#fff4c2', '#7a5c00', 60, 5),
('Data Structures & Algorithms', 'Video Course', 'storage', '#e1bee7', '#4a148c', 100, 6),
('Biology: Cell Structure', 'Interactive Module', 'biotech', '#a7f3d0', '#204f38', 55, 7),
('Public Speaking Masterclass', 'Video Course', 'record-voice-over', '#ffddb4', '#633f00', 70, 8),
('Physics: Newton''s Laws', 'Simulation', 'science', '#c2e8ff', '#004d67', 65, 9),
('Web Development Bootcamp', 'Interactive Tutorial', 'language', '#e7deff', '#531ad0', 120, 10),
('Statistics for Beginners', 'Article Series', 'bar-chart', '#c2e8ff', '#00526d', 45, 11),
('Environmental Science', 'Documentary', 'eco', '#a7f3d0', '#204f38', 50, 12),
('Machine Learning Fundamentals', 'Video Course', 'psychology', '#e1bee7', '#4a148c', 150, 13),
('Shakespeare: Complete Works', 'eBook', 'menu-book', '#ffddb4', '#633f00', 80, 14),
('Organic Chemistry Reactions', 'Interactive Module', 'biotech', '#ffccbc', '#bf360c', 90, 15);

-- 4. TIMETABLE SESSIONS (4 sessions)
INSERT INTO timetable_sessions (time_label, subject, location, location_icon, teacher_name, teacher_subtitle, teacher_avatar, tag_color, sort_order) VALUES
('9:00 AM', 'Advanced Physics', 'Room 402, Block B', 'location-on', 'Dr. Sarah Mills', 'Quantum Mechanics', 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4F7muJ3_AE25mMhts2ot_4tYzm5qJDKmL9Lc8ZnsNIP5igWMMAm2VloyNUuiYlaIxPBL43xAeIrDifrYBwjRQlNRz7Zt0c0NIYzRZieowgvYdhsqnY5aHuzr3-2T6-ilfD6c92uDjnClwW9jxOB9C8NUzWUxFqBXrjk39onuUM0C1ghkuiYFmKThOnhrEtTl8Zwqo-7Iw6IHfrkJcGHCaCc9SI0Onm2PpWzne04B-BDMyt6JjadNseTh1e8by8aTVYzpeqzgv_ME', 'tertiary', 1),
('11:00 AM', 'Calculus III', 'Online Session', 'videocam', 'Prof. James Lee', 'Advanced Mathematics', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjuKTXy47QLF86O7IZGMa39qocTWEDR6XaAnHFpMjYpIa5qJjnMR0ubm6fJl0H1_GqoxtFlzAOkgy9bSUsnxq483ZUAxLN5pqhxEI93l-_JCaVRsOzySGjnrFovO8HfcadyAf2BFP2m5pEkvCPvcGb2gFCcYCneQ8NpE_1kusk7WL3ZtZwoW820fP6xDtJiNB2t8oZi55YQGVhzUPzGw4R8aiEd7dDniYttEoe_cWQu7tXDjnXw69Rvkl7dIMT03pf14kF2hfGOz8', 'primary', 2),
('1:00 PM', 'Computer Science', 'Lab 3, Tech Building', 'computer', 'Ms. Rachel Kim', 'Data Structures', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEu1WYCXkoubbGdML7philvEaNFJe_CDJ8LRjPy8qXOotS9H9Mi3PHzvhi8jBh3HlVGhZWrAVKjsLL2_OmyW8xry4zJF6Sr6wr7AV_cdhyZcGbT6FdcVrWo2IOYiIm1UEdKLmAvGfyu3Ag889iSIili70u_EDty3N90cW9k4yBjBXgnVc13lKSanDRUsVdyco6vXQSRxK4wVPXiNKIr45LYdMLpeBs4pxv7HohT5xTB_Pr9TLdvLYDRF0o60GBzMK-xmjDbzkeEQI', 'primary', 3),
('3:00 PM', 'English Literature', 'Room 201, Main Block', 'location-on', 'Mr. David Thompson', 'Modern Poetry', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXZu-u3hcH4GHG2hRQ20wcSFyvYGEtVgvcLFqSaWV3OIGCLhTHQ-tJ6fErreBpLMJg4ejf5Lj69twPQ-2ztiR1fmJGx1y1B32lZpbXHEUmxZuiFofh-gwi3ntyW--WwseZV8Dc1vQNPi2D-e5J9kVoZ48HSHLHOTqbcExRWCHdwUrNx6Dcc0ogZRs3vLGHueEKgz0NMspKoBXvG2C86XRnL7WA_lJbpope_j8EXfJ9ZupKu_Q-_rB7XtasEzJnfd5nAbww-M0OVqc', 'tertiary', 4);

-- Verify the data
SELECT 'Badges' as table_name, COUNT(*) as count FROM badges
UNION ALL
SELECT 'Communities', COUNT(*) FROM communities
UNION ALL
SELECT 'Content Resources', COUNT(*) FROM content_resources
UNION ALL
SELECT 'Timetable Sessions', COUNT(*) FROM timetable_sessions;
```

## Step 3: Click "Run" (or press Cmd+Enter)

You should see a success message and a verification table showing:
- 8 badges
- 8 communities
- 15 content resources
- 4 timetable sessions

## Step 4: Test in Your App

Now open your React Native app and test:
- ✅ Communities tab - see 8 communities
- ✅ Content Library - see 15 resources
- ✅ Home screen - see 4 timetable sessions
- ✅ Points screen - see 8 badges

All features are now fully workable with data!
