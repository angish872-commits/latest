import Link from 'next/link';
import { getBots } from '@/app/actions/bots';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bot, Edit, PlusCircle } from 'lucide-react';
import type { Bot as BotType } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

type BotListProps = {
  userId: string;
};

export async function BotList({ userId }: BotListProps) {
  const bots = await getBots(userId);

  if (bots.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
        <div className="flex flex-col items-center gap-2 text-center">
          <h3 className="text-2xl font-bold tracking-tight">You have no bots</h3>
          <p className="text-sm text-muted-foreground">
            Get started by creating a new bot.
          </p>
          <Button className="mt-4" asChild>
            <Link href="/dashboard/bots/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                Create New Bot
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {bots.map((bot: BotType) => (
        <Card key={bot.id}>
          <CardHeader className="flex flex-row items-center gap-4">
            <div
              className="p-3 rounded-md"
              style={{ backgroundColor: `${bot.primaryColor}20`, color: bot.primaryColor }}
            >
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-lg">{bot.name}</CardTitle>
              <CardDescription>
                <Badge variant="outline" className="mt-1">ID: {bot.id}</Badge>
              </CardDescription>
            </div>
          </CardHeader>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href={`/dashboard/bots/${bot.id}`}>
                <Edit className="mr-2 h-4 w-4" /> Edit Bot
              </Link>
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
