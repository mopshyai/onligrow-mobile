import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useAppGlobalState } from '../state/AppContext';
import {
  fetchPostsWithLikes,
  setPostLiked,
  createPost,
  timeAgo,
} from '../services/onligrowApi';
import { supabase } from '../utils/supabase';
import type { Tables } from '../types/database.types';

const DEFAULT_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBTZp-BNVgaiCPCkqzKZ8P5JdCSut5iwQ4BN_zq6yl1g5oXSeKZ6DI5O8nRWrZDgZB4Qv2SphV3ZIabg1jjI1vJ4ppugc9YioRqSclrUvacGRr7IkUlO3PPqXrlxfKu27M1SVWtuSkj-Uj8C6MAC7u2nTlLC4ZxSKk6xeuuxYqaz5q7ePGAdrhhGKzpkBWZ_9pYLm3JmdZc9cDcBx9RaQAJvm-7INvXY7Oi8piIXxj-tlU8kK_Ajoffr_Ajp90YslPJTmwA60iZPw0';

type FeedPostView = {
  id: string;
  authorName: string;
  authorSubtitle: string;
  authorAvatar: string;
  content: string;
  images: string[];
  likes: number;
  comments: number;
  isLikedByMe: boolean;
  timeAgo: string;
};

function toFeedView(row: Tables<'posts'>, liked: boolean): FeedPostView {
  const sub = row.author_subtitle?.trim() || '';
  return {
    id: row.id,
    authorName: row.author_display_name,
    authorSubtitle: sub,
    authorAvatar: row.author_avatar || DEFAULT_AVATAR,
    content: row.content,
    images: row.image_urls ?? [],
    likes: row.likes_count,
    comments: row.comments_count,
    isLikedByMe: liked,
    timeAgo: timeAgo(row.created_at),
  };
}

const PostItem = ({
  post,
  meAvatar,
  onToggleLike,
}: {
  post: FeedPostView;
  meAvatar: string;
  onToggleLike: (postId: string, currentlyLiked: boolean) => void;
}) => {
  const [isLiked, setIsLiked] = useState(post.isLikedByMe);
  const [likesCount, setLikesCount] = useState(post.likes);

  useEffect(() => {
    setIsLiked(post.isLikedByMe);
    setLikesCount(post.likes);
  }, [post.id, post.isLikedByMe, post.likes]);

  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleLike = () => {
    scale.value = withSpring(1.5, {}, () => {
      scale.value = withSpring(1);
    });
    const next = !isLiked;
    setIsLiked(next);
    setLikesCount((c) => c + (next ? 1 : -1));
    onToggleLike(post.id, isLiked);
  };

  const subtitleLine = [post.authorSubtitle, post.timeAgo].filter(Boolean).join(' • ');

  return (
    <View className="bg-surface-container-lowest rounded-xl shadow-sm elevation-2 overflow-hidden mb-6">
      <View className="p-4 flex-row items-center justify-between">
        <View className="flex-row items-center gap-3">
          <Image className="w-10 h-10 rounded-full object-cover" source={{ uri: post.authorAvatar }} />
          <View>
            <Text className="font-bodyBold text-sm text-on-surface">{post.authorName}</Text>
            <Text className="text-xs text-on-surface-variant font-body">{subtitleLine}</Text>
          </View>
        </View>
        <TouchableOpacity className="p-2 rounded-full">
          <MaterialIcons name="more-horiz" size={24} color="#7a7487" />
        </TouchableOpacity>
      </View>

      <View className="px-4 pb-4">
        <Text className="text-on-surface text-sm font-body leading-relaxed">{post.content}</Text>
      </View>

      {post.images && post.images.length > 0 && (
        <View className="mx-4 mb-4 rounded-xl overflow-hidden aspect-video relative">
          <Image className="w-full h-full object-cover" source={{ uri: post.images[0] }} />
          {post.images.length > 1 && (
            <View className="absolute top-4 right-4 bg-black/40 px-3 py-1 rounded-full flex-row items-center gap-1.5">
              <MaterialIcons name="photo-library" size={12} color="#ffffff" />
              <Text className="text-white text-[10px] font-bodyBold">+{post.images.length - 1}</Text>
            </View>
          )}
        </View>
      )}

      <View className="px-4 pb-4 flex-row items-center justify-between border-b border-surface-container-low">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={handleLike} className="flex-row items-center gap-1 bg-surface-container-low px-3 py-1.5 rounded-full">
            <Animated.View style={animatedStyle}>
              <MaterialIcons name={isLiked ? 'favorite' : 'favorite-border'} size={18} color={isLiked ? '#ba1a1a' : '#494455'} />
            </Animated.View>
            <Text className="text-xs text-on-surface-variant font-bodyBold">{likesCount}</Text>
          </TouchableOpacity>
        </View>
        <View className="flex-row items-center gap-1">
          <MaterialIcons name="chat-bubble-outline" size={18} color="#494455" />
          <Text className="text-xs font-bodyBold text-on-surface-variant">{post.comments}</Text>
        </View>
      </View>

      <View className="px-4 py-3 bg-surface-container-low flex-row gap-3 items-center">
        <Image className="w-7 h-7 rounded-full object-cover" source={{ uri: meAvatar }} />
        <View className="flex-1 bg-surface-container-lowest rounded-full px-4 py-1.5 border border-outline-variant/10">
          <TextInput
            placeholder="Add a comment..."
            placeholderTextColor="#7a7487"
            className="text-xs text-on-surface font-body p-0"
            editable={false}
          />
        </View>
      </View>
    </View>
  );
};

export const FeedScreen = () => {
  const { userId, profile, authError, bootstrapped } = useAppGlobalState();
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState<FeedPostView[]>([]);
  const [composeOpen, setComposeOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [draftImages, setDraftImages] = useState('');
  const [saving, setSaving] = useState(false);

  const meAvatar = profile?.avatar_url || DEFAULT_AVATAR;

  const loadFeed = useCallback(async () => {
    try {
      const { posts: rows, likedPostIds } = await fetchPostsWithLikes(userId);
      setPosts(rows.map((r) => toFeedView(r, likedPostIds.has(r.id))));
    } catch (e: unknown) {
      console.warn('feed load', e);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    if (!bootstrapped) return;
    setLoading(true);
    void loadFeed();
  }, [bootstrapped, loadFeed]);

  useEffect(() => {
    if (!userId || !bootstrapped) return;
    const channel = supabase
      .channel('onligram-feed')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, () => {
        void loadFeed();
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'post_likes' }, () => {
        void loadFeed();
      })
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [userId, bootstrapped, loadFeed]);

  const handleToggleLike = async (postId: string, currentlyLiked: boolean) => {
    if (!userId) return;
    try {
      await setPostLiked(postId, userId, !currentlyLiked);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Could not update like';
      Alert.alert('Onligram', msg);
      void loadFeed();
    }
  };

  const submitPost = async () => {
    const text = draft.trim();
    if (!text) {
      Alert.alert('Post', 'Write something first.');
      return;
    }
    const urls = draftImages
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    setSaving(true);
    try {
      await createPost(text, urls);
      setDraft('');
      setDraftImages('');
      setComposeOpen(false);
      await loadFeed();
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Could not create post';
      Alert.alert('Post', msg);
    } finally {
      setSaving(false);
    }
  };

  if (!bootstrapped) {
    return (
      <View className="flex-1 bg-surface items-center justify-center pt-24">
        <ActivityIndicator size="large" color="#531ad0" />
      </View>
    );
  }

  if (!userId) {
    return (
      <View className="flex-1 bg-surface px-6 pt-28">
        <Text className="text-lg font-headlineExtra text-on-surface mb-2">Onligram</Text>
        <Text className="text-on-surface-variant font-body">
          {authError || 'Sign in to view and post on the school feed.'}
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-surface">
      <ScrollView contentContainerStyle={{ paddingTop: 100, paddingBottom: 120 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="py-2 mb-6" contentContainerStyle={{ paddingHorizontal: 24, gap: 20 }}>
          <View className="items-center gap-1.5">
            <View className="w-16 h-16 rounded-full items-center justify-center bg-surface-container-lowest border border-dashed border-outline-variant">
              <MaterialIcons name="add" size={24} color="#531ad0" />
            </View>
            <Text className="text-[11px] font-bodyBold text-on-surface-variant">Add Story</Text>
          </View>
          {[
            { name: 'Sarah', uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6K9S6iGkNlx7YmUsgKxIJo7FkdsNZPodXWvUyq88S6dDlnnXo3cz3nqcZCVcRsmGYVMR0Vs2e3DA6L3TooBottAcd5xRWZvSda3GFdfsGkC0OyUV92L84zjDY321u6GEfwXFvUmHVxPlA0DrJKOFrkxM-6ppNZqv-4cyFy8aHo9RH87zB_iKKCr5J17WFkT_Hwm6wK5pPIdv0RK17ounZyM1KakVX_198D8EBLAZ9DCg5e2_Ca0PIzOqQMoVMcAp_PmpA_mypqwo' },
            { name: 'David', uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCXZu-u3hcH4GHG2hRQ20wcSFyvYGEtVgvcLFqSaWV3OIGCLhTHQ-tJ6fErreBpLMJg4ejf5Lj69twPQ-2ztiR1fmJGx1y1B32lZpbXHEUmxZuiFofh-gwi3ntyW--WwseZV8Dc1vQNPi2D-e5J9kVoZ48HSHLHOTqbcExRWCHdwUrNx6Dcc0ogZRs3vLGHueEKgz0NMspKoBXvG2C86XRnL7WA_lJbpope_j8EXfJ9ZupKu_Q-_rB7XtasEzJnfd5nAbww-M0OVqc' },
            { name: 'Elena', uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEu1WYCXkoubbGdML7philvEaNFJe_CDJ8LRjPy8qXOotS9H9Mi3PHzvhi8jBh3HlVGhZWrAVKjsLL2_OmyW8xry4zJF6Sr6wr7AV_cdhyZcGbT6FdcVrWo2IOYiIm1UEdKLmAvGfyu3Ag889iSIili70u_EDty3N90cW9k4yBjBXgnVc13lKSanDRUsVdyco6vXQSRxK4wVPXiNKIr45LYdMLpeBs4pxv7HohT5xTB_Pr9TLdvLYDRF0o60GBzMK-xmjDbzkeEQI' },
            { name: 'Marcus', uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_nRwAqo92Zwp-KxM3CQDWR7mO9K2fWsy5nxnVv_y_nkqjWw_qV0Ghl1CVmc9RDHXnmSNXqc_DQzQnEOZ0NLkr0mI7EvYUymeCym4_Iv21jZk4vZhnYltxjbtStAljRfEzQaYeK6lW_oVx94iRj-HL1ncDYUe7b3T_yC7FUoRiw961msRNnXe4ksne0sZ5feODaQ9thHTL7zeH7eXw0In_akgRPuPxU_ssYn5wmkuWU5pEzgPYfwJ-3DcyPWXo6riX0-WZQXmlTzk' },
          ].map((story, idx) => (
            <View key={idx} className="items-center gap-1.5">
              <LinearGradient colors={['#531ad0', '#feae2c']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} className="w-16 h-16 rounded-full p-[2px]">
                <View className="bg-surface p-0.5 rounded-full h-full w-full">
                  <Image className="w-full h-full object-cover rounded-full" source={{ uri: story.uri }} />
                </View>
              </LinearGradient>
              <Text className="text-[11px] font-bodyBold text-on-surface-variant">{story.name}</Text>
            </View>
          ))}
        </ScrollView>

        <View className="px-4 flex-col">
          {loading ? (
            <ActivityIndicator className="mt-8" color="#531ad0" />
          ) : posts.length === 0 ? (
            <Text className="text-on-surface-variant font-body text-center mt-8 px-4">
              No posts yet. Tap + to share something with your school.
            </Text>
          ) : (
            posts.map((p) => <PostItem key={p.id} post={p} meAvatar={meAvatar} onToggleLike={handleToggleLike} />)
          )}
        </View>
      </ScrollView>

      <TouchableOpacity
        onPress={() => setComposeOpen(true)}
        className="absolute bottom-28 right-6 w-14 h-14 bg-secondary-container rounded-2xl shadow-xl items-center justify-center z-50 elevation-5"
      >
        <MaterialIcons name="add" size={32} color="#6b4500" />
      </TouchableOpacity>

      <Modal visible={composeOpen} animationType="slide" transparent onRequestClose={() => setComposeOpen(false)}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1 justify-end bg-black/40">
          <View className="bg-surface-container-lowest rounded-t-3xl p-6 pb-10">
            <Text className="text-lg font-headlineExtra text-on-surface mb-4">New post</Text>
            <TextInput
              multiline
              placeholder="What would you like to share?"
              placeholderTextColor="#7a7487"
              className="min-h-[120px] text-on-surface font-body border border-outline-variant rounded-xl p-4 mb-3"
              value={draft}
              onChangeText={setDraft}
            />
            <Text className="text-xs text-on-surface-variant mb-1">Image URLs (optional, comma-separated)</Text>
            <TextInput
              placeholder="https://..."
              placeholderTextColor="#7a7487"
              className="text-on-surface font-body border border-outline-variant rounded-xl p-3 mb-4"
              value={draftImages}
              onChangeText={setDraftImages}
            />
            <View className="flex-row gap-3">
              <TouchableOpacity onPress={() => setComposeOpen(false)} className="flex-1 py-3 rounded-xl bg-surface-container-high items-center">
                <Text className="font-bodyBold text-on-surface">Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => void submitPost()}
                disabled={saving}
                className="flex-1 py-3 rounded-xl bg-primary items-center"
              >
                {saving ? <ActivityIndicator color="#fff" /> : <Text className="font-bodyBold text-white">Post</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};
