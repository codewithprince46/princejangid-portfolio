import { redirect } from 'next/navigation';
import { createServerSupabaseClient, isSupabaseServerConfigured } from './server';

export interface AdminSession {
  userId: string;
  email: string;
}

/**
 * Verifies on the server that the current request has a valid Supabase session
 * AND that the user exists in the `admin_users` table.
 * Returns null if unauthenticated or unauthorized.
 */
export async function getAdminSession(): Promise<AdminSession | null> {
  if (!isSupabaseServerConfigured()) {
    return null;
  }

  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return null;
    }

    const { data: adminRecord, error: adminError } = await supabase
      .from('admin_users')
      .select('id, email')
      .eq('user_id', user.id)
      .maybeSingle();

    if (adminError || !adminRecord) {
      return null;
    }

    return {
      userId: user.id,
      email: adminRecord.email || user.email || '',
    };
  } catch {
    return null;
  }
}

/**
 * Server-side guard for protected admin pages.
 */
export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }
  return session;
}
