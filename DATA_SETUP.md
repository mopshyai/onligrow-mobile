# OnliGrow App - Data Setup Guide

## Overview
This guide helps you populate your Supabase database with realistic data to make all app features workable.

## What's Included

The `seed_data.sql` file contains data for:

### ✅ Badges (8 badges)
- Top Contributor, AI Explorer, Streak Master, Growth Peer
- Champion, Scholar, Researcher, Code Master
- Each with unique icons, colors, and point requirements

### ✅ Communities (8 communities)
- Advanced Math Seekers, Biology Enthusiasts, Tech Innovators
- Literature Club, Physics Lab, Debate Society
- Chemistry Circle, Robotics Team
- Each with cover images, member counts, and descriptions

### ✅ Content Resources (15 resources)
- Video courses, interactive tutorials, articles, PDFs
- Topics: Calculus, Python, History, Chemistry, Writing, Data Structures
- Point values: 30-150 OP per resource

### ✅ Timetable Sessions (4 sessions)
- Morning to afternoon schedule
- Physics, Calculus, Computer Science, English Literature
- With teacher info and locations

## Setup Instructions

### 1. Run the SQL Script

1. Open your Supabase project dashboard
2. Go to **SQL Editor**
3. Create a new query
4. Copy the entire contents of `seed_data.sql`
5. Paste and click **Run**

### 2. Create Test User Profiles

Sign up through the app to create user profiles. The app will automatically create profile entries in the database.

### 3. Test Each Feature

#### Communities
- Open Communities tab
- Join/leave communities
- Check member counts update

#### Content Library
- Open Content Library
- Tap resources to complete them
- Earn OP points for each completion
- Completed resources show "Completed" badge

#### Points & Badges
- View your total OP balance
- Check leaderboard rankings
- See badge progress (unlock at point thresholds)

#### Timetable
- View today's schedule on Home screen
- See teacher info and locations
- Admin panel to add more sessions

#### Career Quiz
- Take the 3-question career assessment
- Get personalized results
- Earn 50 OP on completion
- Results saved to your profile

#### Counselling
- Request AI counselling session
- Book expert 1-on-1 session
- Bookings stored for school team

#### Feed (Onligram)
- Create posts with text and images
- Like/unlike posts
- View stories
- Real-time updates

## Adding More Data

### Add More Posts
After creating user profiles, you can:
1. Use the app's post creation feature (+ button)
2. Or manually insert via SQL (update USER_ID placeholders in seed_data.sql)

### Add More Timetable Sessions
Use the Timetable Admin Panel in the app or insert via SQL.

### Add More Resources
```sql
INSERT INTO content_resources (title, resource_type, icon, color, icon_color, points_value, sort_order)
VALUES ('Your Title', 'Video Course', 'play-circle', '#c2e8ff', '#00526d', 50, 16);
```

## Verification

Run these queries in Supabase SQL Editor to verify:

```sql
-- Check badges
SELECT COUNT(*) as badge_count FROM badges;

-- Check communities
SELECT COUNT(*) as community_count FROM communities;

-- Check resources
SELECT COUNT(*) as resource_count FROM content_resources;

-- Check timetable
SELECT COUNT(*) as session_count FROM timetable_sessions;

-- Check user profiles
SELECT id, display_name, points, streak FROM profiles;
```

## Features Now Workable

✅ **Home Screen** - Shows timetable, points, streak
✅ **Points Screen** - Leaderboard, badges, OP balance
✅ **Communities** - Join/leave, view members
✅ **Content Library** - Complete resources, earn OP
✅ **Career Quiz** - Take quiz, get results, earn OP
✅ **Counselling** - Book AI/expert sessions
✅ **Feed** - Create posts, like, comment
✅ **Profile** - View stats, badges, certificates

## Troubleshooting

**No data showing?**
- Verify SQL script ran without errors
- Check Supabase logs for any issues
- Ensure RLS policies allow reading data

**Can't complete resources?**
- Make sure you're signed in
- Check user_id exists in profiles table

**Leaderboard empty?**
- Create multiple user profiles
- Complete resources to earn points
- Points automatically update leaderboard

## Next Steps

1. Run the seed script
2. Create 2-3 test user accounts
3. Complete some resources to earn points
4. Join communities
5. Take the career quiz
6. Create posts on the feed
7. Test all features end-to-end

Your OnliGrow app is now fully functional with realistic data!
