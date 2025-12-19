'use client';

import { useState, useTransition } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { Bot } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChatWindow } from './ChatWindow';
import { updateBot } from '@/app/actions/bots';
import { useToast } from '@/hooks/use-toast';
import { integrateKnowledgeBase } from '@/ai/flows/knowledge-base-integration';
import { Save, Loader2, BrainCircuit, Bot as BotIcon, Palette } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/firebase';

const botSchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  primaryColor: z.string().regex(/^#[0-9A-F]{6}$/i, 'Must be a valid hex color'),
  systemPrompt: z.string().min(10, 'System prompt must be at least 10 characters'),
  knowledgeBase: z.string().optional(),
});

type BotFormData = z.infer<typeof botSchema>;

export function BotBuilder({ initialData }: { initialData: Bot }) {
  const [isPending, startTransition] = useTransition();
  const [isSyncing, startSyncTransition] = useTransition();
  const { toast } = useToast();
  const router = useRouter();
  const { user } = useUser();

  const form = useForm<BotFormData>({
    resolver: zodResolver(botSchema),
    defaultValues: {
      name: initialData.name,
      primaryColor: initialData.primaryColor,
      systemPrompt: initialData.systemPrompt,
      knowledgeBase: '',
    },
  });

  const watchedValues = form.watch();

  const handleSaveChanges = async (data: BotFormData) => {
    if (!user) {
        toast({ title: 'Error', description: 'You must be logged in.', variant: 'destructive' });
        return;
    }
    startTransition(() => {
      updateBot(initialData.id, {
        name: data.name,
        primaryColor: data.primaryColor,
        systemPrompt: data.systemPrompt,
      }).then((result) => {
        if (result.success) {
          toast({ title: 'Success', description: 'Bot saved successfully.' });
          router.refresh();
        } else {
          toast({ title: 'Error', description: result.message, variant: 'destructive' });
        }
      });
    });
  };

  const handleSyncKnowledge = async () => {
    const knowledgeBase = form.getValues('knowledgeBase');
    if (!knowledgeBase || knowledgeBase.trim() === '') {
      toast({ title: 'Info', description: 'Knowledge base is empty.' });
      return;
    }
    startSyncTransition(async () => {
        const result = await integrateKnowledgeBase({ botId: initialData.id, knowledgeBase });
        if (result.success) {
            toast({ title: 'Success', description: 'Knowledge base integrated successfully.' });
            form.setValue('knowledgeBase', '');
        } else {
            toast({ title: 'Error', description: result.message, variant: 'destructive' });
        }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSaveChanges)} className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BotIcon className="h-5 w-5" /> Bot Settings
              </CardTitle>
              <CardDescription>Configure your bot's name, color, and personality.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Bot Name</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="primaryColor"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel className='flex items-center gap-2'>
                            <Palette className="h-4 w-4" /> Primary Color
                        </FormLabel>
                        <FormControl>
                            <div className="relative">
                                <Input {...field} className="pl-12"/>
                                <Controller
                                    name="primaryColor"
                                    control={form.control}
                                    render={({ field: { onChange, value } }) => (
                                        <input
                                            type="color"
                                            onChange={onChange}
                                            value={value}
                                            className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0 border-none cursor-pointer appearance-none bg-transparent"
                                            style={{backgroundColor: 'transparent'}}
                                        />
                                    )}
                                />
                            </div>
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
                    <FormControl><Textarea {...field} rows={6} className="font-code" /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BrainCircuit className="h-5 w-5" /> Knowledge Base
              </CardTitle>
              <CardDescription>Add text or a URL to give your bot specific knowledge.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="knowledgeBase"
                render={({ field }) => (
                  <FormItem>
                    <FormControl><Textarea {...field} placeholder="Paste text or URL here..." rows={6} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="button" onClick={handleSyncKnowledge} disabled={isSyncing} className="w-full">
                {isSyncing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sync Knowledge
              </Button>
            </CardContent>
          </Card>
          <Button type="submit" disabled={isPending} className="w-full">
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
        <div className="lg:col-span-2 h-[80vh] min-h-[600px]">
          <ChatWindow
            botName={watchedValues.name}
            primaryColor={watchedValues.primaryColor}
            systemPrompt={watchedValues.systemPrompt}
          />
        </div>
      </form>
    </Form>
  );
}
