export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      action1_install_attempts: {
        Row: {
          attempted_at: string
          blocked_until: string | null
          id: number
          ip_hash: string
          result: string
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          blocked_until?: string | null
          id?: never
          ip_hash: string
          result: string
        }
        Update: {
          attempted_at?: string
          blocked_until?: string | null
          id?: never
          ip_hash?: string
          result?: string
        }
        Relationships: []
      }
      alert_settings: {
        Row: {
          alert_type: string
          config: Json | null
          enabled: boolean
          id: string
          recipient_email: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          config?: Json | null
          enabled?: boolean
          id?: string
          recipient_email?: string | null
          updated_at?: string
        }
        Update: {
          alert_type?: string
          config?: Json | null
          enabled?: boolean
          id?: string
          recipient_email?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          key: string
          updated_at: string | null
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string | null
          value: string
        }
        Update: {
          key?: string
          updated_at?: string | null
          value?: string
        }
        Relationships: []
      }
      audit_log: {
        Row: {
          action: string
          actor: string
          created_at: string
          details: Json | null
          id: string
          resource_id: string | null
          resource_name: string | null
          resource_type: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor?: string
          created_at?: string
          details?: Json | null
          id?: string
          resource_id?: string | null
          resource_name?: string | null
          resource_type?: string | null
        }
        Update: {
          action?: string
          actor?: string
          created_at?: string
          details?: Json | null
          id?: string
          resource_id?: string | null
          resource_name?: string | null
          resource_type?: string | null
        }
        Relationships: []
      }
      bot_misses: {
        Row: {
          created_at: string
          id: string
          question: string
          resolved: boolean
          user_role: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          question: string
          resolved?: boolean
          user_role?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          question?: string
          resolved?: boolean
          user_role?: string | null
        }
        Relationships: []
      }
      bot_usage_counter: {
        Row: {
          count: number
          period_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          count?: number
          period_key: string
          updated_at?: string
        }
        Update: {
          count?: number
          period_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      endpoint_groups: {
        Row: {
          color: string | null
          created_at: string
          description: string | null
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      endpoints_metadata: {
        Row: {
          alias: string | null
          client: string | null
          contact_phone: string | null
          created_at: string
          endpoint_id: string
          endpoint_name: string
          group_id: string | null
          notes: string | null
          office: string | null
          tags: string[] | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alias?: string | null
          client?: string | null
          contact_phone?: string | null
          created_at?: string
          endpoint_id: string
          endpoint_name: string
          group_id?: string | null
          notes?: string | null
          office?: string | null
          tags?: string[] | null
          updated_at?: string
        }
        Update: {
          alias?: string | null
          client?: string | null
          contact_phone?: string | null
          created_at?: string
          endpoint_id?: string
          endpoint_name?: string
          group_id?: string | null
          notes?: string | null
          office?: string | null
          tags?: string[] | null
          updated_at?: string
        }
        Relationships: []
      }
      script_executions: {
        Row: {
          alert_sent: boolean | null
          completed_at: string | null
          created_at: string
          duration_ms: number | null
          endpoint_alias: string | null
          endpoint_id: string | null
          endpoint_name: string | null
          error_message: string | null
          group_id: string | null
          group_name: string | null
          id: string
          job_id: string | null
          result_summary: string | null
          script_name: string
          status: string
          triggered_by: string | null
          user_role: string | null
        }
        ComputedFields: never
        Insert: {
          alert_sent?: boolean | null
          completed_at?: string | null
          created_at?: string
          duration_ms?: number | null
          endpoint_alias?: string | null
          endpoint_id?: string | null
          endpoint_name?: string | null
          error_message?: string | null
          group_id?: string | null
          group_name?: string | null
          id?: string
          job_id?: string | null
          result_summary?: string | null
          script_name: string
          status?: string
          triggered_by?: string | null
          user_role?: string | null
        }
        Update: {
          alert_sent?: boolean | null
          completed_at?: string | null
          created_at?: string
          duration_ms?: number | null
          endpoint_alias?: string | null
          endpoint_id?: string | null
          endpoint_name?: string | null
          error_message?: string | null
          group_id?: string | null
          group_name?: string | null
          id?: string
          job_id?: string | null
          result_summary?: string | null
          script_name?: string
          status?: string
          triggered_by?: string | null
          user_role?: string | null
        }
        Relationships: []
      }
      script_ratings: {
        Row: {
          created_at: string
          id: string
          message_hash: string
          rating: number
          script_name: string | null
          user_role: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message_hash: string
          rating: number
          script_name?: string | null
          user_role?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          message_hash?: string
          rating?: number
          script_name?: string | null
          user_role?: string | null
        }
        Relationships: []
      }
      script_usage: {
        Row: {
          created_at: string
          event_type: string
          id: string
          script_name: string
          user_role: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_type: string
          id?: string
          script_name: string
          user_role?: string | null
        }
        Update: {
          created_at?: string
          event_type?: string
          id?: string
          script_name?: string
          user_role?: string | null
        }
        Relationships: []
      }
      scripts: {
        Row: {
          category: string
          created_at: string | null
          description: string
          id: string
          is_public: boolean
          name: string
          script: string
          script_action1: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string | null
          description?: string
          id?: string
          is_public?: boolean
          name: string
          script: string
          script_action1?: string | null
          updated_at?: string | null
        }
        Update: {
          category?: string
          created_at?: string | null
          description?: string
          id?: string
          is_public?: boolean
          name?: string
          script?: string
          script_action1?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      backup_export_tables: {
        Args: Record<PropertyKey, never>
        Returns: {
          key_column: string
          table_name: string
        }[]
      }
      record_action1_install_attempt: {
        Args: { p_ip_hash: string; p_success: boolean }
        Returns: number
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

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
