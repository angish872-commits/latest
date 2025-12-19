import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, BrainCircuit, BotMessageSquare, Palette, Database, Languages } from 'lucide-react';
import { MainNav } from '@/components/landing/MainNav';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'logicbot-dashboard');
  return (
    <div className="flex min-h-screen flex-col">
      <MainNav />
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-primary/5">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Build Custom AI Chatbots in Minutes with LogicBot
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Create, customize, and deploy intelligent chatbots with your own data. No code required.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/signup">Get Started for Free</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/login">Sign In</Link>
                  </Button>
                </div>
              </div>
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt="LogicBot Dashboard"
                  width={600}
                  height={400}
                  className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
            </div>
          </div>
        </section>
        
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Everything You Need to Build Your Bot</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  LogicBot provides a powerful suite of tools to bring your AI assistant to life, from intuitive building to seamless integration.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <div className="grid gap-1 text-center">
                <div className="flex justify-center items-center">
                    <div className="rounded-full bg-primary/10 p-4 text-primary">
                        <BotMessageSquare className="h-8 w-8" />
                    </div>
                </div>
                <h3 className="text-lg font-bold">Intuitive Bot Builder</h3>
                <p className="text-sm text-muted-foreground">Visually create and test your bots in a real-time chat interface. Adjust system prompts and see immediate results.</p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="flex justify-center items-center">
                    <div className="rounded-full bg-primary/10 p-4 text-primary">
                        <Palette className="h-8 w-8" />
                    </div>
                </div>
                <h3 className="text-lg font-bold">Real-time Customization</h3>
                <p className="text-sm text-muted-foreground">Change your bot's appearance, including primary colors, to match your brand identity perfectly.</p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="flex justify-center items-center">
                    <div className="rounded-full bg-primary/10 p-4 text-primary">
                        <Database className="h-8 w-8" />
                    </div>
                </div>
                <h3 className="text-lg font-bold">Knowledge Base Integration</h3>
                <p className="text-sm text-muted-foreground">Power your bot with your own data by simply pasting text or a URL. Our AI will summarize and integrate it.</p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="flex justify-center items-center">
                    <div className="rounded-full bg-primary/10 p-4 text-primary">
                        <BrainCircuit className="h-8 w-8" />
                    </div>
                </div>
                <h3 className="text-lg font-bold">Powered by Gemini</h3>
                <p className="text-sm text-muted-foreground">Leverage the speed and intelligence of Google's Gemini 1.5 Flash for quick and accurate responses.</p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="flex justify-center items-center">
                    <div className="rounded-full bg-primary/10 p-4 text-primary">
                        <CheckCircle className="h-8 w-8" />
                    </div>
                </div>
                <h3 className="text-lg font-bold">Secure and Multi-Tenant</h3>
                <p className="text-sm text-muted-foreground">With Firebase Authentication and Firestore, your data is secure and isolated from other users.</p>
              </div>
              <div className="grid gap-1 text-center">
                <div className="flex justify-center items-center">
                    <div className="rounded-full bg-primary/10 p-4 text-primary">
                        <Languages className="h-8 w-8" />
                    </div>
                </div>
                <h3 className="text-lg font-bold">Multi-Language Support</h3>
                <p className="text-sm text-muted-foreground">Automatically detects and responds in Nepali or Hindi, expanding your reach.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 LogicBot. All rights reserved.</p>
      </footer>
    </div>
  );
}
