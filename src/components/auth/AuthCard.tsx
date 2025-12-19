import { Logo } from '@/components/icons/Logo';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';

type AuthCardProps = {
  title: string;
  description: string;
  footerText: string;
  footerLinkText: string;
  footerLink: string;
  children: React.ReactNode;
};

export function AuthCard({
  title,
  description,
  footerText,
  footerLink,
  footerLinkText,
  children,
}: AuthCardProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <Link href="/" className="flex items-center gap-2 text-foreground">
                    <Logo className="h-8 w-8 text-primary" />
                    <span className="text-2xl font-bold font-headline">LogicBot</span>
                </Link>
            </div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
        <CardFooter className="justify-center text-sm">
          <p className="text-muted-foreground">
            {footerText}{' '}
            <Link href={footerLink} className="font-medium text-primary hover:underline">
              {footerLinkText}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
