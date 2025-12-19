
'use client';
import { Suspense } from 'react';
import { BotList } from '@/components/dashboard/bots/BotList';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import { useUser } from '@/firebase';
import { redirect } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';


function BotListPageClient() {
    const { user, isUserLoading } = useUser();

    if (isUserLoading) {
        return (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="h-[170px] bg-card rounded-lg border p-4 space-y-4">
                        <div className="flex items-center gap-4">
                            <Skeleton className="w-12 h-12 rounded-md" />
                            <div className="space-y-2">
                                <Skeleton className="h-5 w-32 rounded-md" />
                                <Skeleton className="h-4 w-24 rounded-md" />
                            </div>
                        </div>
                        <Skeleton className="h-10 w-full rounded-md" />
                    </div>
                ))}
            </div>
        )
    }

    if (!user) {
        // This should theoretically not be reached due to layout protection
        redirect('/login');
        return null;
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
