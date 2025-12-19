
'use client';
import { Suspense } from 'react';
import { BotList } from '@/components/dashboard/bots/BotList';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, User } from 'lucide-react';
import { useUser } from '@/firebase';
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
        return (
            <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm h-96">
                <div className="flex flex-col items-center gap-2 text-center">
                    <User className="h-16 w-16 text-muted-foreground" />
                    <h3 className="text-2xl font-bold tracking-tight">Login to see your bots</h3>
                    <p className="text-sm text-muted-foreground">
                        Sign up or log in to create and manage your bots.
                    </p>
                    <Button className="mt-4" asChild>
                        <Link href="/login">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Login / Sign Up
                        </Link>
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <Suspense fallback={<div>Loading bots...</div>}>
            <BotList userId={user.uid} />
        </Suspense>
    );
}


export default function BotsPage() {
    const { user } = useUser();

    return (
        <>
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight font-headline">My Bots</h1>
                    <p className="text-muted-foreground">Here is a list of all your created bots.</p>
                </div>
                <Button asChild disabled={!user}>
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
