'use server';

import { getBotById } from "@/app/actions/bots";
import { BotBuilder } from "@/components/dashboard/bots/BotBuilder";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import { notFound } from "next/navigation";


export default async function BotEditorPage({ params }: { params: { botId: string } }) {
    if (params.botId === 'new') {
        // This should be handled by the /new page, but as a fallback:
        notFound();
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

    return <BotBuilder initialData={bot} />
}
