import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { LoginForm } from '@/components/auth/login-form';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Acceso al Sistema | Janus Core',
  description: 'Portal de autenticación y acceso a la plataforma Janus Core.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; err?: string; ok?: string }>;
}) {
  const params = await searchParams;
  let user = null;
  try {
    const supabase = await createSupabaseServerClient();
    const { data } = await supabase.auth.getUser();
    user = data?.user || null;
  } catch (err) {
    console.warn('[SignInPage] Auth check failed gracefully:', err);
  }

  // If already logged in, redirect directly to hub
  if (user) {
    redirect('/');
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-12 dark:bg-black sm:px-6 lg:px-8 font-sans">
      <LoginForm
        initialMode={params.mode || 'signin'}
        initialError={params.err || null}
        initialSuccess={params.ok || null}
      />
    </div>
  );
}
