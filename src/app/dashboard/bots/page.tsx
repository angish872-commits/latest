import { Suspense } from 'react';
import { BotList } from '@/components/dashboard/bots/BotList';
import { auth } from 'firebase-admin';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getAuth } from 'firebase/auth';
import { app } from '@/lib/firebase';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';

async function getUserId() {
  // This is a simplified way to get user on server for prototype
  // In production, you'd use a more robust session management
  const user = getAuth(app).currentUser;
  // This won't work on server components directly.
  // A proper implementation would require middleware and session handling.
  // For now we will rely on client side fetching of user.
  // But since the parent layout is a client component that ensures user is logged in,
  // we need a way to pass the user to this server component.
  // We cannot, so we will make this a client component.
  // Wait, let's rethink. The parent is client, but this child is server.
  // It's not possible to pass non-serializable props.
  // Let's make this page client and get user from auth hook.
  return null; // This indicates we need a different approach.
}

// Due to limitations in getting the auth user in a server component without a full session setup,
// we will fetch the userId on the client side in a wrapper component.
// `BotList` is a server component that accepts `userId`.

import { useAuth } from '@/hooks/use-auth';

function BotListPageClient() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-[170px] bg-card rounded-lg border p-4 space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-md bg-muted animate-pulse"></div>
                            <div className="space-y-2">
                                <div className="h-5 w-32 bg-muted animate-pulse rounded-md"></div>
                                <div className="h-4 w-24 bg-muted animate-pulse rounded-md"></div>
                            </div>
                        </div>
                        <div className="h-10 w-full bg-muted animate-pulse rounded-md"></div>
                    </div>
                ))}
            </div>
        )
    }

    if (!user) {
        // This should theoretically not be reached due to layout protection
        redirect('/login');
    }

    return (
        <Suspense fallback={<div>Loading bots...</div>}>
            <BotList userId={user.uid} />
        </Suspense>
    );
}


export default function BotsPage() {
    return (
        <>
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight font-headline">My Bots</h1>
                    <p className="text-muted-foreground">Here is a list of all your created bots.</p>
                </div>
                <Button asChild>
                    <Link href="/dashboard/bots/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Bot
                    </Link>
                </Button>
            </div>
            <div className='mt-6'>
                <BotListPageClient />
            </div>
        </>
    );
}
