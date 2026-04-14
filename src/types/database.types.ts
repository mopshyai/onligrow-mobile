export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '14.5'
  }
  public: {
    Tables: {
      badges: {
        Row: {
          color: string
          icon: string
          icon_color: string
          id: string
          label: string
          min_points: number
          slug: string
          sort_order: number
        }
        Insert: {
          color: string
          icon: string
          icon_color: string
          id?: string
          label: string
          min_points?: number
          slug: string
          sort_order?: number
        }
        Update: {
          color?: string
          icon?: string
          icon_color?: string
          id?: string
          label?: string
          min_points?: number
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      career_quiz_results: {
        Row: {
          created_at: string
          id: string
          scores: Json
          top_track: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          scores?: Json
          top_track: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          scores?: Json
          top_track?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'career_quiz_results_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      career_reports: {
        Row: {
          career_match: string
          generated_at: string
          id: string
          pdf_url: string | null
          user_id: string
        }
        Insert: {
          career_match: string
          generated_at?: string
          id?: string
          pdf_url?: string | null
          user_id: string
        }
        Update: {
          career_match?: string
          generated_at?: string
          id?: string
          pdf_url?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'career_reports_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      certificates: {
        Row: {
          created_at: string
          document_url: string | null
          id: string
          issued_at: string
          subtitle: string | null
          title: string
          user_id: string
        }
        Insert: {
          created_at?: string
          document_url?: string | null
          id?: string
          issued_at?: string
          subtitle?: string | null
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          document_url?: string | null
          id?: string
          issued_at?: string
          subtitle?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'certificates_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      communities: {
        Row: {
          background_color: string
          category: string
          cover_image: string | null
          created_at: string
          description: string | null
          icon: string
          icon_color: string
          id: string
          member_count: number
          name: string
        }
        Insert: {
          background_color: string
          category: string
          cover_image?: string | null
          created_at?: string
          description?: string | null
          icon: string
          icon_color: string
          id?: string
          member_count?: number
          name: string
        }
        Update: {
          background_color?: string
          category?: string
          cover_image?: string | null
          created_at?: string
          description?: string | null
          icon?: string
          icon_color?: string
          id?: string
          member_count?: number
          name?: string
        }
        Relationships: []
      }
      community_members: {
        Row: {
          community_id: string
          joined_at: string
          user_id: string
        }
        Insert: {
          community_id: string
          joined_at?: string
          user_id: string
        }
        Update: {
          community_id?: string
          joined_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'community_members_community_id_fkey'
            columns: ['community_id']
            isOneToOne: false
            referencedRelation: 'communities'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'community_members_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      content_completions: {
        Row: {
          completed_at: string
          resource_id: string
          user_id: string
        }
        Insert: {
          completed_at?: string
          resource_id: string
          user_id: string
        }
        Update: {
          completed_at?: string
          resource_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'content_completions_resource_id_fkey'
            columns: ['resource_id']
            isOneToOne: false
            referencedRelation: 'content_resources'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'content_completions_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      content_resources: {
        Row: {
          color: string
          created_at: string
          icon: string
          icon_color: string
          id: string
          points_value: number
          resource_type: string
          sort_order: number
          title: string
        }
        Insert: {
          color: string
          created_at?: string
          icon: string
          icon_color: string
          id?: string
          points_value?: number
          resource_type: string
          sort_order?: number
          title: string
        }
        Update: {
          color?: string
          created_at?: string
          icon?: string
          icon_color?: string
          id?: string
          points_value?: number
          resource_type?: string
          sort_order?: number
          title?: string
        }
        Relationships: []
      }
      counselling_bookings: {
        Row: {
          booking_type: string
          created_at: string
          id: string
          notes: string | null
          scheduled_at: string | null
          status: string
          user_id: string
        }
        Insert: {
          booking_type: string
          created_at?: string
          id?: string
          notes?: string | null
          scheduled_at?: string | null
          status?: string
          user_id: string
        }
        Update: {
          booking_type?: string
          created_at?: string
          id?: string
          notes?: string | null
          scheduled_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'counselling_bookings_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      point_events: {
        Row: {
          created_at: string
          delta: number
          id: string
          reason: string
          user_id: string
        }
        Insert: {
          created_at?: string
          delta: number
          id?: string
          reason: string
          user_id: string
        }
        Update: {
          created_at?: string
          delta?: number
          id?: string
          reason?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'point_events_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      post_likes: {
        Row: {
          created_at: string
          post_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'post_likes_post_id_fkey'
            columns: ['post_id']
            isOneToOne: false
            referencedRelation: 'posts'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'post_likes_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      posts: {
        Row: {
          author_avatar: string | null
          author_display_name: string
          author_id: string
          author_subtitle: string | null
          comments_count: number
          content: string
          created_at: string
          id: string
          image_urls: string[]
          likes_count: number
        }
        Insert: {
          author_avatar?: string | null
          author_display_name: string
          author_id: string
          author_subtitle?: string | null
          comments_count?: number
          content: string
          created_at?: string
          id?: string
          image_urls?: string[]
          likes_count?: number
        }
        Update: {
          author_avatar?: string | null
          author_display_name?: string
          author_id?: string
          author_subtitle?: string | null
          comments_count?: number
          content?: string
          created_at?: string
          id?: string
          image_urls?: string[]
          likes_count?: number
        }
        Relationships: [
          {
            foreignKeyName: 'posts_author_id_fkey'
            columns: ['author_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      profiles: {
        Row: {
          assignments_count: number
          attendance_pct: number | null
          avatar_url: string | null
          created_at: string
          display_name: string | null
          grade: string | null
          id: string
          modules_done: number
          points: number
          school: string | null
          streak: number
          updated_at: string
        }
        Insert: {
          assignments_count?: number
          attendance_pct?: number | null
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          grade?: string | null
          id: string
          modules_done?: number
          points?: number
          school?: string | null
          streak?: number
          updated_at?: string
        }
        Update: {
          assignments_count?: number
          attendance_pct?: number | null
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          grade?: string | null
          id?: string
          modules_done?: number
          points?: number
          school?: string | null
          streak?: number
          updated_at?: string
        }
        Relationships: []
      }
      timetable_sessions: {
        Row: {
          created_at: string
          created_by: string | null
          day: string | null
          id: string
          location: string
          location_icon: string
          sort_order: number
          subject: string
          tag_color: string
          teacher_avatar: string | null
          teacher_name: string
          teacher_subtitle: string | null
          time_label: string
          type: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          day?: string | null
          id?: string
          location: string
          location_icon?: string
          sort_order?: number
          subject: string
          tag_color?: string
          teacher_avatar?: string | null
          teacher_name: string
          teacher_subtitle?: string | null
          time_label: string
          type?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          day?: string | null
          id?: string
          location?: string
          location_icon?: string
          sort_order?: number
          subject?: string
          tag_color?: string
          teacher_avatar?: string | null
          teacher_name?: string
          teacher_subtitle?: string | null
          time_label?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: 'timetable_sessions_created_by_fkey'
            columns: ['created_by']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
      user_badges: {
        Row: {
          badge_id: string
          earned_at: string
          user_id: string
        }
        Insert: {
          badge_id: string
          earned_at?: string
          user_id: string
        }
        Update: {
          badge_id?: string
          earned_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'user_badges_badge_id_fkey'
            columns: ['badge_id']
            isOneToOne: false
            referencedRelation: 'badges'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'user_badges_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_user_points: {
        Args: { p_delta: number; p_reason: string }
        Returns: undefined
      }
      sync_badges_for_user: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema['Tables']
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
