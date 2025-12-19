import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, PlusCircle } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
      <div className="flex flex-col items-center gap-2 text-center">
        <Bot className="h-16 w-16 text-muted-foreground" />
        <h3 className="text-2xl font-bold tracking-tight">
          Welcome to your LogicBot Dashboard
        </h3>
        <p className="text-sm text-muted-foreground">
          You can manage your bots, create new ones, and more.
        </p>
        <div className="flex gap-4 mt-4">
            <Button asChild>
                <Link href="/dashboard/bots/new">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create New Bot
                </Link>
            </Button>
            <Button variant="secondary" asChild>
                <Link href="/dashboard/bots">
                    View My Bots
                </Link>
            </Button>
        </div>
      </div>
    </div>
  );
}
