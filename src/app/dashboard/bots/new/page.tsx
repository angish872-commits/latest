'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { createBot } from '@/app/actions/bots';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, PlusCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const newBotSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  systemPrompt: z.string().min(10, 'System prompt must be at least 10 characters').optional(),
  primaryColor: z.string().regex(/^#[0-9A-F]{6}$/i, 'Must be a valid hex color').optional(),
});

type NewBotFormData = z.infer<typeof newBotSchema>;

export default function NewBotPage() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();

  const form = useForm<NewBotFormData>({
    resolver: zodResolver(newBotSchema),
    defaultValues: {
      name: '',
      systemPrompt: 'You are a helpful assistant.',
      primaryColor: '#3F51B5',
    },
  });

  const onSubmit = (data: NewBotFormData) => {
    if (!user) {
      toast({ title: 'Error', description: 'You must be logged in to create a bot.', variant: 'destructive' });
      return;
    }
    startTransition(() => {
      createBot({
        userId: user.uid,
        name: data.name,
        systemPrompt: data.systemPrompt || 'You are a helpful assistant.',
        primaryColor: data.primaryColor || '#3F51B5',
      }).then((result) => {
        if (result.success) {
          toast({ title: 'Success', description: 'Bot created successfully!' });
          router.push('/dashboard/bots');
        } else {
          toast({ title: 'Error', description: result.message, variant: 'destructive' });
        }
      });
    });
  };
  
  if (authLoading) {
    return (
      <div className="max-w-2xl mx-auto">
        <Skeleton className="h-14 w-1/2 mb-2" />
        <Skeleton className="h-8 w-3/4 mb-8" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight font-headline">Create a New Bot</h1>
      <p className="text-muted-foreground">Fill out the details below to create your new AI assistant.</p>
      <div className="mt-6 max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Bot Details</CardTitle>
            <CardDescription>
              This information will define your bot's identity and behavior.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Bot Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Customer Support Bot" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="systemPrompt"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>System Prompt</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Define the bot's personality and instructions..."
                          rows={5}
                          className='font-code'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                    control={form.control}
                    name="primaryColor"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Primary Color</FormLabel>
                            <FormControl>
                                <Input type="color" {...field} className='p-1 h-12 w-24' />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                 />
                <Button type="submit" disabled={isPending || !user} className='w-full'>
                  {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Create Bot
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
