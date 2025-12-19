import { AuthCard } from '@/components/auth/AuthCard';
import { LoginForm } from '@/components/auth/LoginForm';
import { Suspense } from 'react';

export default function LoginPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthCard
        title="Welcome Back"
        description="Sign in to manage your AI bots"
        footerText="Don't have an account?"
        footerLink="/signup"
        footerLinkText="Sign up"
      >
        <LoginForm />
      </AuthCard>
    </Suspense>
  );
}
