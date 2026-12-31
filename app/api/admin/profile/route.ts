import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/supabase/auth';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { profileSchema } from '@/lib/validations';

export async function PATCH(request: Request) {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = profileSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const supabase = await createServerSupabaseClient();

    const { data: existing } = await supabase
      .from('profile')
      .select('id')
      .limit(1)
      .maybeSingle();

    const payload = {
      ...parsed.data,
      profile_image: parsed.data.profile_image || null,
      location: parsed.data.location || null,
    };

    const result = existing
      ? await supabase
          .from('profile')
          .update(payload)
          .eq('id', existing.id)
          .select()
          .single()
      : await supabase.from('profile').insert(payload).select().single();

    if (result.error) {
      return NextResponse.json({ error: result.error.message }, { status: 400 });
    }

    return NextResponse.json({ profile: result.data });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
