# Timetable Feature Implementation Summary

## Overview
Implemented a two-mode timetable system with school-wide and personal timetables.

## Database Changes Required

### Run this SQL migration in your Supabase SQL Editor:

```sql
-- Add type column to timetable_sessions table
ALTER TABLE timetable_sessions
ADD COLUMN IF NOT EXISTS type TEXT DEFAULT 'school' CHECK (type IN ('school', 'personal'));

-- Add day column for better scheduling
ALTER TABLE timetable_sessions
ADD COLUMN IF NOT EXISTS day TEXT;

-- Update existing records to be 'school' type
UPDATE timetable_sessions
SET type = 'school'
WHERE type IS NULL;

-- Create indexes for faster filtering
CREATE INDEX IF NOT EXISTS idx_timetable_type ON timetable_sessions(type);
CREATE INDEX IF NOT EXISTS idx_timetable_created_by ON timetable_sessions(created_by);
```

## Features Implemented

### MODE 1: School Timetable (Read-Only for Students)
- **Location**: HomeScreen → "School Timetable" section
- **Access**: TimetableAdminScreen for admin/teachers
- **Behavior**:
  - Students can view but not edit
  - Admin can create/edit/delete via TimetableAdminScreen
  - Stored with `type = 'school'` and `created_by = null`
  - Displays as horizontal scrollable cards

### MODE 2: Personal Timetable (Student Editable)
- **Location**: HomeScreen → "My Timetable" section
- **Access**: StudentTimetableScreen for students
- **Behavior**:
  - Students can add/edit/delete their own classes
  - Stored with `type = 'personal'` and `created_by = userId`
  - Empty state with "+ Add Class" CTA
  - Full CRUD operations available

## Files Modified

1. **src/types/database.types.ts** - Added `type` and `day` columns
2. **src/data/mockData.ts** - Updated TimetableSession interface
3. **src/services/onligrowApi.ts** - Added separate fetch functions and CRUD operations
4. **src/state/AppContext.tsx** - Split into schoolTimetable and personalTimetable states
5. **src/screens/HomeScreen.tsx** - Shows both timetable sections separately
6. **src/screens/TimetableAdminScreen.tsx** - Creates school timetables
7. **src/screens/StudentTimetableScreen.tsx** - Full CRUD for personal timetables
8. **src/navigation/HomeStackNavigator.tsx** - Added StudentTimetable route

## Key Features

### StudentTimetableScreen
- List of all personal classes with edit/delete buttons
- Add new class form with fields:
  - Subject (required)
  - Time (required)
  - Day (optional, selectable from Monday-Sunday)
  - Location (required)
  - Teacher Name (required)
  - Teacher Role (optional)
  - Color Tag (Blue/Green)
- Edit mode: Click edit icon to populate form
- Delete with confirmation dialog
- Skeleton loaders while fetching

### HomeScreen
- Two separate sections stacked vertically
- School Timetable first (read-only)
- My Timetable second (with Manage button)
- Empty states for both sections
- Loading indicators
- Horizontal scrollable cards for both

## API Functions Added

- `fetchSchoolTimetable()` - Get all school classes
- `fetchPersonalTimetable(userId)` - Get user's personal classes
- `deleteTimetableSession(sessionId)` - Delete a class
- `updateTimetableSession(sessionId, updates)` - Update a class

## Next Steps

1. Run the SQL migration in Supabase
2. Test the app - both modes should work independently
3. Verify permissions (students can't edit school timetable)
4. Add more features as needed (drag-to-reorder, recurring classes, etc.)
