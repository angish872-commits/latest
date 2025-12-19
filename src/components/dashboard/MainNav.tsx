'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, Home, PlusCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

const links = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: Home,
  },
  {
    href: '/dashboard/bots',
    label: 'My Bots',
    icon: Bot,
  },
];

export function MainNav({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  const pathname = usePathname();

  return (
    <nav
      className={cn('flex flex-col gap-2 flex-1', className)}
      {...props}
    >
        <Button asChild>
            <Link href="/dashboard/bots/new">
                <PlusCircle className="mr-2 h-4 w-4" />
                New Bot
            </Link>
        </Button>
        <div className='flex flex-col gap-1 mt-4'>
            {links.map((link) => (
                <Button
                key={link.href}
                asChild
                variant={pathname === link.href ? 'secondary' : 'ghost'}
                className="justify-start"
                >
                <Link href={link.href}>
                    <link.icon className="mr-2 h-4 w-4" />
                    {link.label}
                </Link>
                </Button>
            ))}
      </div>
    </nav>
  );
}
