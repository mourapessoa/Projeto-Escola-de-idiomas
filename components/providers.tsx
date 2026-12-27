"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";
import type { Profile } from "@/types/database";
import type { SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_LANGUAGE, type LanguageCode } from "@/lib/languages";

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  loading: boolean;
  signOut: () => Promise<void>;
  /** Atualiza o idioma em estudo do aluno (otimista, com rollback em caso de erro). */
  updateLearningLanguage: (language: LanguageCode) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  signOut: async () => {},
  updateLearningLanguage: async () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const supabaseRef = useRef<SupabaseClient | null>(null);

  const getSupabase = () => {
    if (!supabaseRef.current) {
      supabaseRef.current = createClient();
    }
    return supabaseRef.current;
  };

  useEffect(() => {
    const supabase = getSupabase();

    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .single();
        setProfile(data);
      }

      setLoading(false);
    };

    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setUser(session?.user ?? null);

      if (session?.user) {
        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .single();
        setProfile(data);
      } else {
        setProfile(null);
      }

      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    const supabase = getSupabase();
    await supabase.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  const updateLearningLanguage = async (language: LanguageCode) => {
    if (!user) return;
    const previous = profile?.learning_language ?? DEFAULT_LANGUAGE;
    setProfile((current) =>
      current ? { ...current, learning_language: language } : current
    );

    const { error } = await getSupabase()
      .from("profiles")
      .update({ learning_language: language })
      .eq("id", user.id);

    if (error) {
      setProfile((current) =>
        current ? { ...current, learning_language: previous } : current
      );
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, profile, loading, signOut, updateLearningLanguage }}
    >
      {children}
    </AuthContext.Provider>
  );
}
