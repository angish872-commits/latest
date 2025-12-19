import { getBotById } from '@/app/actions/bots';
import { BotBuilder } from '@/components/dashboard/bots/BotBuilder';
import { useAuth } from '@/hooks/use-auth';
import { redirect } from 'next/navigation';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';
import { headers } from 'next/headers';

// This is a workaround to get user on server component.
// In a real app, a proper session management system should be in place.
async function getUserIdFromServer() {
  const headersList = headers();
  // This header is set in a hypothetical middleware that is not part of this implementation
  // but this pattern allows server components to access user info.
  // For this prototype, we'll make this page a client component to use the auth hook.
  return null;
}

export default async function BotEditorPage({ params }: { params: { botId: string } }) {
    // This page will be a client component to easily get user auth state.
    // The previous implementation of BotListPageClient showed this is a viable pattern.
    // However, for data fetching, it's better to keep this as a server component.
    // Let's assume for the prototype that we can't get userId on server securely.
    // So, we'll make the page a client component.
    // Re-evaluating: Let's keep it a server component and make the inner component client.
    // The user id will be fetched in the client component and passed to actions. This is the pattern.
    // The getBotById action will also need to be called on client.

    // Let's create a client wrapper.
    return <BotEditorPageClient botId={params.botId} />
}

// Client component wrapper
'use client'
import { useEffect, useState } from 'react';
import type { Bot } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

function BotEditorPageClient({ botId }: { botId: string }) {
    const { user, loading: authLoading } = useAuth();
    const [bot, setBot] = useState<Bot | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (authLoading) return;
        if (!user) {
            redirect('/login');
            return;
        }

        async function fetchBot() {
            try {
                const botData = await getBotById(user!.uid, botId);
                if (botData) {
                    setBot(botData);
                } else {
                    setError("Bot not found or you don't have permission to access it.");
                }
            } catch (e: any) {
                setError("Failed to load bot data.");
            } finally {
                setLoading(false);
            }
        }

        if (botId === 'new') {
            // This is handled by a separate page now.
            redirect('/dashboard/bots/new');
        } else {
            fetchBot();
        }

    }, [user, authLoading, botId]);


    if (authLoading || loading) {
        return (
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
                <div className="lg:col-span-1 space-y-6">
                    <Skeleton className="h-[350px] w-full" />
                    <Skeleton className="h-[300px] w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
                <div className="lg:col-span-2">
                    <Skeleton className="h-[80vh] min-h-[600px] w-full" />
                </div>
            </div>
        );
    }
    
    if (error) {
        return (
            <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        );
    }

    if (!bot) {
        // This case should be covered by the error state.
        return null;
    }

    return <BotBuilder initialData={bot} />;
}
