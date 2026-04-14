import type { TimetableSession } from '../data/mockData';
import { supabase } from '../utils/supabase';
import type { Json, Tables, TablesUpdate } from '../types/database.types';

/** Keys stored in career_quiz_results.scores — keep in sync with CareerGuidanceScreen categories. */
const CAREER_QUIZ_SCORE_KEYS = [
  'engineer',
  'doctor',
  'artist',
  'business',
  'scientist',
  'teacher',
  'civilservice',
  'sports',
  'designer',
  'ai_engineer',
  'data_scientist',
  'content_creator',
  'lawyer',
  'finance_ca',
  'psychologist',
] as const;

export function mergeSavedCareerScores(raw: Json | null | undefined): Record<string, number> {
  const out: Record<string, number> = {};
  const obj =
    raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  for (const k of CAREER_QUIZ_SCORE_KEYS) {
    const v = obj[k];
    out[k] = typeof v === 'number' && Number.isFinite(v) ? v : 0;
  }
  return out;
}

export type AppProfile = Pick<
  Tables<'profiles'>,
  | 'id'
  | 'display_name'
  | 'grade'
  | 'school'
  | 'avatar_url'
  | 'points'
  | 'streak'
  | 'attendance_pct'
  | 'assignments_count'
  | 'modules_done'
>;

export function mapTimetableRow(row: Tables<'timetable_sessions'>): TimetableSession {
  return {
    id: row.id,
    time: row.time_label,
    subject: row.subject,
    location: row.location,
    locationIcon: row.location_icon,
    teacherName: row.teacher_name,
    teacherSubtitle: row.teacher_subtitle ?? '',
    teacherAvatar: row.teacher_avatar ?? '',
    tagColor: row.tag_color === 'tertiary' ? 'tertiary' : 'primary',
    createdBy: row.created_by,
    type: (row.type === 'personal' ? 'personal' : 'school') as 'school' | 'personal',
    day: row.day ?? undefined,
  };
}

export function timeAgo(iso: string): string {
  const sec = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (sec < 45) return 'just now';
  if (sec < 3600) return `${Math.floor(sec / 60)}m ago`;
  if (sec < 86400) return `${Math.floor(sec / 3600)}h ago`;
  return `${Math.floor(sec / 86400)}d ago`;
}

export async function fetchTimetable(): Promise<TimetableSession[]> {
  const { data, error } = await supabase
    .from('timetable_sessions')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw error;
  return (data ?? []).map(mapTimetableRow);
}

export async function fetchSchoolTimetable(): Promise<TimetableSession[]> {
  const { data, error } = await supabase
    .from('timetable_sessions')
    .select('*')
    .eq('type', 'school')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw error;
  return (data ?? []).map(mapTimetableRow);
}

export async function fetchPersonalTimetable(userId: string): Promise<TimetableSession[]> {
  const { data, error } = await supabase
    .from('timetable_sessions')
    .select('*')
    .eq('type', 'personal')
    .eq('created_by', userId)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error) throw error;
  return (data ?? []).map(mapTimetableRow);
}

/** `session.id` is ignored; Postgres generates the row id. */
export async function insertTimetableSession(session: TimetableSession, userId: string | null): Promise<TimetableSession> {
  const maxSortRes = await supabase.from('timetable_sessions').select('sort_order').order('sort_order', { ascending: false }).limit(1).maybeSingle();

  const nextOrder = (maxSortRes.data?.sort_order ?? -1) + 1;

  const { data, error } = await supabase
    .from('timetable_sessions')
    .insert({
      time_label: session.time,
      subject: session.subject,
      location: session.location,
      location_icon: session.locationIcon,
      teacher_name: session.teacherName,
      teacher_subtitle: session.teacherSubtitle || null,
      teacher_avatar: session.teacherAvatar || null,
      tag_color: session.tagColor,
      sort_order: nextOrder,
      created_by: userId,
      type: session.type || 'school',
      day: session.day || null,
    })
    .select('*')
    .single();
  if (error) throw error;
  return mapTimetableRow(data);
}

export async function deleteTimetableSession(sessionId: string): Promise<void> {
  const { error } = await supabase.from('timetable_sessions').delete().eq('id', sessionId);
  if (error) throw error;
}

export async function updateTimetableSession(sessionId: string, updates: Partial<TimetableSession>): Promise<TimetableSession> {
  const patch: Record<string, unknown> = {};
  if (updates.time !== undefined) patch.time_label = updates.time;
  if (updates.subject !== undefined) patch.subject = updates.subject;
  if (updates.location !== undefined) patch.location = updates.location;
  if (updates.locationIcon !== undefined) patch.location_icon = updates.locationIcon;
  if (updates.teacherName !== undefined) patch.teacher_name = updates.teacherName;
  if (updates.teacherSubtitle !== undefined) patch.teacher_subtitle = updates.teacherSubtitle || null;
  if (updates.teacherAvatar !== undefined) patch.teacher_avatar = updates.teacherAvatar || null;
  if (updates.tagColor !== undefined) patch.tag_color = updates.tagColor;
  if (updates.day !== undefined) patch.day = updates.day || null;

  const { data, error } = await supabase.from('timetable_sessions').update(patch).eq('id', sessionId).select('*').single();
  if (error) throw error;
  return mapTimetableRow(data);
}

export async function fetchCommunities(): Promise<Tables<'communities'>[]> {
  const { data, error } = await supabase.from('communities').select('*').order('name');
  if (error) throw error;
  return data ?? [];
}

export async function fetchProfile(userId: string): Promise<AppProfile | null> {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
  if (error) throw error;
  return data;
}

export async function fetchPostsWithLikes(userId: string | null) {
  const { data: posts, error } = await supabase.from('posts').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  const list = posts ?? [];
  if (!userId || list.length === 0) {
    return { posts: list, likedPostIds: new Set<string>() };
  }
  const ids = list.map((p) => p.id);
  const { data: likes } = await supabase.from('post_likes').select('post_id').eq('user_id', userId).in('post_id', ids);
  const likedPostIds = new Set((likes ?? []).map((l) => l.post_id));
  return { posts: list, likedPostIds };
}

export async function setPostLiked(postId: string, userId: string, liked: boolean) {
  if (liked) {
    const { error } = await supabase.from('post_likes').insert({ post_id: postId, user_id: userId });
    if (error && error.code !== '23505') throw error;
  } else {
    const { error } = await supabase.from('post_likes').delete().eq('post_id', postId).eq('user_id', userId);
    if (error) throw error;
  }
}

export async function createPost(content: string, imageUrls: string[]) {
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr) throw userErr;
  const uid = userData.user?.id;
  if (!uid) throw new Error('Not signed in');

  const { data: prof, error: pErr } = await supabase.from('profiles').select('display_name, grade, school, avatar_url').eq('id', uid).maybeSingle();
  if (pErr) throw pErr;

  const subtitleParts = [prof?.grade, prof?.school].filter(Boolean);
  const authorSubtitle = subtitleParts.length ? subtitleParts.join(' • ') : null;

  const { data, error } = await supabase
    .from('posts')
    .insert({
      author_id: uid,
      author_display_name: prof?.display_name?.trim() || 'Student',
      author_subtitle: authorSubtitle,
      author_avatar: prof?.avatar_url,
      content: content.trim(),
      image_urls: imageUrls.filter(Boolean),
    })
    .select('*')
    .single();
  if (error) throw error;
  return data;
}

export async function rpcAddUserPoints(delta: number, reason: string) {
  const { error } = await supabase.rpc('add_user_points', { p_delta: delta, p_reason: reason });
  if (error) throw error;
}

export async function fetchBadgeCatalog() {
  const { data, error } = await supabase.from('badges').select('*').order('sort_order');
  if (error) throw error;
  return data ?? [];
}

export async function fetchEarnedBadgesWithDetails(userId: string) {
  const { data: rows, error } = await supabase.from('user_badges').select('badge_id, earned_at').eq('user_id', userId);
  if (error) throw error;
  if (!rows?.length) return [] as { earned_at: string; badge: Tables<'badges'> }[];
  const ids = rows.map((r) => r.badge_id);
  const { data: badgeRows, error: e2 } = await supabase.from('badges').select('*').in('id', ids);
  if (e2) throw e2;
  const byId = new Map((badgeRows ?? []).map((b) => [b.id, b]));
  return rows
    .map((r) => {
      const badge = byId.get(r.badge_id);
      return badge ? { earned_at: r.earned_at, badge } : null;
    })
    .filter((x): x is { earned_at: string; badge: Tables<'badges'> } => x != null);
}

export type LeaderboardRow = {
  rank: number;
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  points: number;
};

export async function fetchLeaderboard(limit = 20): Promise<LeaderboardRow[]> {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, display_name, avatar_url, points')
    .order('points', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return (data ?? []).map((row, i) => ({
    rank: i + 1,
    id: row.id,
    display_name: row.display_name,
    avatar_url: row.avatar_url,
    points: row.points,
  }));
}

export async function fetchContentResources() {
  const { data, error } = await supabase.from('content_resources').select('*').order('sort_order');
  if (error) throw error;
  return data ?? [];
}

export async function fetchCompletedResourceIds(userId: string): Promise<Set<string>> {
  const { data, error } = await supabase.from('content_completions').select('resource_id').eq('user_id', userId);
  if (error) throw error;
  return new Set((data ?? []).map((r) => r.resource_id));
}

export async function completeContentResource(userId: string, resourceId: string, points: number) {
  const { error: insErr } = await supabase.from('content_completions').insert({ user_id: userId, resource_id: resourceId });
  if (insErr?.code === '23505') {
    throw new Error('already_completed');
  }
  if (insErr) throw insErr;
  await rpcAddUserPoints(points, `content:${resourceId}`);
}

export async function saveCareerQuizResult(userId: string, topTrack: string, scores: Record<string, number>) {
  const { error } = await supabase.from('career_quiz_results').insert({
    user_id: userId,
    top_track: topTrack,
    scores: scores as Json,
  });
  if (error) throw error;
}

export async function fetchLatestCareerResult(userId: string) {
  const { data, error } = await supabase
    .from('career_quiz_results')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function insertCareerReport(userId: string, careerMatch: string, pdfUrl: string | null) {
  const { error } = await supabase.from('career_reports').insert({
    user_id: userId,
    career_match: careerMatch,
    pdf_url: pdfUrl,
  });
  if (error) throw error;
}

/** Best-effort parent WhatsApp ping via Edge Function — never throws. */
export async function notifyParentCareerResult(payload: {
  studentId: string;
  studentName: string;
  topCareer: string;
  matchPercent: number;
  assessmentDate: string;
}) {
  try {
    await supabase.functions.invoke('notify-parent-career-result', { body: payload });
  } catch {
    /* silent */
  }
}

export async function fetchJoinedCommunityIds(userId: string): Promise<Set<string>> {
  const { data, error } = await supabase.from('community_members').select('community_id').eq('user_id', userId);
  if (error) throw error;
  return new Set((data ?? []).map((r) => r.community_id));
}

export async function joinCommunity(userId: string, communityId: string) {
  const { error } = await supabase.from('community_members').insert({ user_id: userId, community_id: communityId });
  if (error && error.code !== '23505') throw error;
}

export async function leaveCommunity(userId: string, communityId: string) {
  const { error } = await supabase.from('community_members').delete().eq('user_id', userId).eq('community_id', communityId);
  if (error) throw error;
}

export async function createCounsellingBooking(
  userId: string,
  bookingType: 'ai_session' | 'expert_1on1',
  notes?: string,
  scheduledAt?: string | null,
) {
  const { error } = await supabase.from('counselling_bookings').insert({
    user_id: userId,
    booking_type: bookingType,
    notes: notes ?? null,
    scheduled_at: scheduledAt ?? null,
    status: 'pending',
  });
  if (error) throw error;
}

export async function fetchCertificates(userId: string) {
  const { data, error } = await supabase.from('certificates').select('*').eq('user_id', userId).order('issued_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function insertCertificate(
  userId: string,
  title: string,
  subtitle?: string,
  documentUrl?: string | null,
) {
  const { error } = await supabase.from('certificates').insert({
    user_id: userId,
    title,
    subtitle: subtitle ?? null,
    document_url: documentUrl ?? null,
  });
  if (error) throw error;
}

export async function updateProfileBasics(
  userId: string,
  fields: { display_name?: string; grade?: string; school?: string; avatar_url?: string | null },
) {
  const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (fields.display_name !== undefined) patch.display_name = fields.display_name.trim() || null;
  if (fields.grade !== undefined) patch.grade = fields.grade.trim() || null;
  if (fields.school !== undefined) patch.school = fields.school.trim() || null;
  if (fields.avatar_url !== undefined) patch.avatar_url = fields.avatar_url;
  const { error } = await supabase.from('profiles').update(patch as TablesUpdate<'profiles'>).eq('id', userId);
  if (error) throw error;
}

export async function fetchContentResourceCount(): Promise<number> {
  const { count, error } = await supabase.from('content_resources').select('*', { count: 'exact', head: true });
  if (error) throw error;
  return count ?? 0;
}
