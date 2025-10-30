import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

// Create a singleton Supabase client instance
let supabaseInstance: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient {
  // Only create instance if we don't have one
  if (!supabaseInstance) {
    try {
      supabaseInstance = createClient(
        `https://${projectId}.supabase.co`,
        publicAnonKey,
        {
          auth: {
            // Persist auth session in localStorage
            storage: typeof window !== 'undefined' ? window.localStorage : undefined,
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: true,
            // Use a specific storage key to avoid conflicts
            storageKey: 'tribalcrafts-auth-token'
          },
          global: {
            headers: {
              'X-Client-Info': 'tribalcrafts-app'
            }
          }
        }
      );
    } catch (error) {
      console.error('Failed to create Supabase client:', error);
      throw new Error('Failed to initialize Supabase client');
    }
  }
  return supabaseInstance;
}

// Function to reset the client instance (useful for testing or cleanup)
export function resetSupabaseClient(): void {
  supabaseInstance = null;
}

// Export the client instance for convenience
export const supabase = getSupabaseClient();

// Export types for convenience
export type { SupabaseClient };