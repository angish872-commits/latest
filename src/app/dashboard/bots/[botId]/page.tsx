'use server';

import { getBotById } from "@/app/actions/bots";
import { BotBuilder } from "@/components/dashboard/bots/BotBuilder";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { initializeFirebaseOnServer } from "@/firebase/server-init";
import { Terminal, User } from "lucide-react";
import { notFound } from "next/navigation";


export default async function BotEditorPage({ params }: { params: { botId: string } }) {
    const { auth } = initializeFirebaseOnServer();
    const user = await auth.currentUser;
    
    if (params.botId === 'new') {
        // This should be handled by the /new page, but as a fallback:
        notFound();
    }
    
    if (!user) {
        // This is a server component, so we can't use the client-side hooks.
        // We'll let the BotBuilder component handle the "login to use" message
        // for a more consistent UI experience.
        return <BotBuilder initialData={null} />
    }
    
    const bot = await getBotById(params.botId);

    if (!bot) {
        return (
             <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Bot not found or you do not have permission to access it.</AlertDescription>
            </Alert>
        )
    }

    // Security check: ensure the logged-in user owns this bot.
    if (bot.ownerId !== user.uid) {
         return (
             <Alert variant="destructive">
                <Terminal className="h-4 w-4" />
                <AlertTitle>Access Denied</AlertTitle>
                <AlertDescription>You do not have permission to access this bot.</AlertDescription>
            </Alert>
        )
    }

    return <BotBuilder initialData={bot} />
}
