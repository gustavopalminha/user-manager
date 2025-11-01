"use client";

import { useTransition } from 'react';
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useSession } from "@/components/context/SessionContext";
import { doLogoff } from '@/components/actions/logoff.actions';
import { useTheme } from '@/components/context/ThemeContext';
import { Moon, Sun } from 'lucide-react';

export default function Header({ className = "" }: { className?: string }) {
  const session = useSession();
  const {theme, setTheme} = useTheme();
  const [isPending, startTransition] = useTransition();
  return (
        <header className={`w-full border-b bg-card text-card-foreground ${className}`}>
          <div className="container flex items-center justify-between h-16">
            <Link href="/">
              <h1 className="text-lg font-bold pl-4">Back Office</h1>
            </Link>
            <nav className="flex items-center gap-3 pr-4">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Toggle theme"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                  {theme === "dark" ? (
                    // Show Sun and Smile for dark theme
                    <>
                      <Sun className="w-5 h-5" />
                    </>
                  ) : (
                    // Show Moon and Heart for light theme
                    <>
                      <Moon className="w-5 h-5" />
                    </>
                  )}
                </Button>
              {
                session && session.state === 'active'? (
                  <Button variant="default" disabled={isPending} onClick={() => startTransition(() => doLogoff())}>{isPending ? 'Logging off…' : 'Log off'}</Button>
                ) : (
                  <>
                    <Link href="/signup">
                      <Button variant="outline">Signup</Button>
                    </Link>
                    <Link href="/login">
                      <Button variant="default">Login</Button>
                    </Link>
                  </>
                )
              }
            </nav>
          </div>
        </header>
    );
}