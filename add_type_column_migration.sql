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

-- Create index for faster filtering
CREATE INDEX IF NOT EXISTS idx_timetable_type ON timetable_sessions(type);
CREATE INDEX IF NOT EXISTS idx_timetable_created_by ON timetable_sessions(created_by);
