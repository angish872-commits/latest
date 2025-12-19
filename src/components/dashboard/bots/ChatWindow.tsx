'use client';

import { useState } from 'react';
import { Paperclip, SendHorizonal } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';
import { chat } from '@/ai/flows/chat';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type ChatWindowProps = {
  botName: string;
  primaryColor: string;
  systemPrompt: string;
};

export function ChatWindow({ botName, primaryColor, systemPrompt }: ChatWindowProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
        id: '1',
        text: `Hello! I am ${botName}, how can I help you today?`,
        role: 'bot',
        createdAt: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const botAvatar = PlaceHolderImages.find(p => p.id === 'logicbot-logo');
  const userAvatar = PlaceHolderImages.find(p => p.id === 'avatar-2');

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      role: 'user',
      createdAt: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const botResponseText = await chat({ systemPrompt, message: input });
        
        const botMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: botResponseText,
            role: 'bot',
            createdAt: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);

    } catch (error) {
      console.error('Error getting chat response:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "Sorry, I'm having trouble connecting. Please try again later.",
        role: 'bot',
        createdAt: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full flex-col rounded-lg border bg-card text-card-foreground shadow-sm">
      <div
        className="flex items-center p-4 border-b rounded-t-lg"
        style={{ backgroundColor: primaryColor }}
      >
        <h3 className="text-lg font-semibold text-primary-foreground">{botName}</h3>
      </div>
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                'flex items-end gap-2',
                message.role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.role === 'bot' && (
                <Avatar className="h-8 w-8">
                  <AvatarImage src={botAvatar?.imageUrl} alt="Bot" data-ai-hint={botAvatar?.imageHint} />
                  <AvatarFallback>B</AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-[70%] rounded-lg px-3 py-2 text-sm',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                )}
                style={{
                  backgroundColor: message.role === 'user' ? primaryColor : '',
                }}
              >
                {message.text}
              </div>
              {message.role === 'user' && (
                 <Avatar className="h-8 w-8">
                  <AvatarImage src={userAvatar?.imageUrl} alt="User" data-ai-hint={userAvatar?.imageHint} />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-2 justify-start">
                 <Avatar className="h-8 w-8">
                  <AvatarImage src={botAvatar?.imageUrl} alt="Bot" data-ai-hint={botAvatar?.imageHint} />
                  <AvatarFallback>B</AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-lg px-3 py-2 flex items-center space-x-1">
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-0"></span>
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-150"></span>
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse delay-300"></span>
                </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <div className="border-t p-4">
        <div className="relative">
          <Input
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSend()}
            className="pr-20"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
            <Button
              type="submit"
              size="icon"
              variant="ghost"
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
            >
              <SendHorizonal className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
