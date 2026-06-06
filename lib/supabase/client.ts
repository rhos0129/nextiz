import { createClient } from "@supabase/supabase-js";

/** 환경 변수에서 Supabase 프로젝트 URL을 읽어 반환합니다. */
function getSupabaseUrl() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL is not set");
  }

  return supabaseUrl;
}

/** 환경 변수에서 Supabase 익명(anon) API 키를 읽어 반환합니다. */
function getSupabaseAnonKey() {
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseAnonKey) {
    throw new Error("NEXT_PUBLIC_SUPABASE_ANON_KEY is not set");
  }

  return supabaseAnonKey;
}

/** Supabase URL과 anon 키로 클라이언트 인스턴스를 생성합니다. */
export function createSupabaseClient() {
  return createClient(getSupabaseUrl(), getSupabaseAnonKey());
}
