"use client"

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseKey &&
  !supabaseUrl.includes("test-project.supabase.co") &&
  supabaseKey !== "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test"
)

function createSupabaseStub() {
  const errorResponse = async () => ({ data: null, error: { message: "Supabase no está configurado" } })
  const stub = {
    from: () => stub,
    insert: errorResponse,
    select: errorResponse,
    order: () => stub,
    eq: () => stub,
    in: () => stub,
    single: errorResponse,
  }
  return stub
}

export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseKey) : createSupabaseStub()
export const supabaseConfigured = isSupabaseConfigured