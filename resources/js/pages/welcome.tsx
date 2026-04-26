import { Head, useForm, usePage } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { Copy, Check, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { login, register, dashboard, shorten } from '@/routes';

export default function Welcome({ canRegister }: { canRegister: boolean }) {
    const { auth, currentTeam, flash } = usePage().props as any;
    const [copied, setCopied] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        original_url: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(shorten.url(), {
            onSuccess: () => {
                reset('original_url');
            },
        });
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shortUrlFromFlash = flash?.short_url;

    return (
        <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
            <Head title="{shiftl} - Simple URL Shortener" />

            <header className="fixed top-0 z-50 w-full border-b border-neutral-200 bg-white/80 backdrop-blur-md dark:border-neutral-800 dark:bg-black/80">
                <div className="container mx-auto flex h-16 items-center justify-between px-4">
                    <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black font-mono text-xl font-bold text-white dark:bg-white dark:text-black">
                            S
                        </div>
                        <span className="font-mono text-xl font-bold tracking-tight">
                            {'{shiftl}'}
                        </span>
                    </div>
                    <nav className="flex items-center gap-4">
                        {auth.user ? (
                            <Link
                                href={dashboard.url({
                                    current_team: currentTeam.slug,
                                })}
                                className="text-sm font-medium hover:underline"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login.url()}
                                    className="text-sm font-medium hover:underline"
                                >
                                    Sign in
                                </Link>
                                {canRegister && (
                                    <Link
                                        href={register.url()}
                                        className="text-sm font-medium hover:underline"
                                    >
                                        Sign up
                                    </Link>
                                )}
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main className="px-4 pt-32 pb-16">
                <div className="container mx-auto max-w-4xl text-center">
                    <h1 className="mb-6 text-5xl font-extrabold tracking-tight md:text-7xl">
                        Shorten your links, <br />
                        <span className="text-neutral-500">
                            expand your reach.
                        </span>
                    </h1>
                    <p className="mx-auto mb-12 max-w-2xl text-lg text-neutral-600 md:text-xl dark:text-neutral-400">
                        Shiftl is a fast and simple URL shortener. Paste your long
                        link and get a short, shareable one in seconds.
                    </p>

                    <Card className="mx-auto max-w-2xl border-neutral-200 shadow-2xl dark:border-neutral-800">
                        <CardHeader className="text-left">
                            <CardTitle>Shorten Link</CardTitle>
                            <CardDescription>
                                Enter your long URL below to create a short
                                link.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submit} className="space-y-4">
                                <div className="flex flex-col gap-3 md:flex-row">
                                    <div className="flex-1 text-left">
                                        <Label
                                            htmlFor="original_url"
                                            className="sr-only"
                                        >
                                            URL
                                        </Label>
                                        <Input
                                            id="original_url"
                                            type="url"
                                            placeholder="Enter your long URL here..."
                                            value={data.original_url}
                                            onChange={(e) =>
                                                setData(
                                                    'original_url',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                            className="h-12 text-lg"
                                        />
                                        {errors.original_url && (
                                            <p className="mt-1 text-sm text-red-500">
                                                {errors.original_url}
                                            </p>
                                        )}
                                    </div>
                                    <Button
                                        type="submit"
                                        disabled={processing}
                                        size="lg"
                                        className="h-12 px-8 text-lg font-bold"
                                    >
                                        {processing ? '...' : 'Shorten'}
                                    </Button>
                                </div>
                            </form>

                            {shortUrlFromFlash && (
                                <div className="mt-8 animate-in rounded-xl border border-neutral-200 bg-neutral-100 p-4 fade-in slide-in-from-bottom-4 dark:border-neutral-800 dark:bg-neutral-900">
                                    <p className="mb-2 text-sm font-medium text-neutral-500">
                                        Your short URL is ready!
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1 truncate rounded-lg border border-neutral-200 bg-white p-3 font-mono text-lg dark:border-neutral-800 dark:bg-black">
                                            {shortUrlFromFlash}
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() =>
                                                copyToClipboard(
                                                    shortUrlFromFlash,
                                                )
                                            }
                                        >
                                            {copied ? (
                                                <Check className="h-4 w-4 text-green-500" />
                                            ) : (
                                                <Copy className="h-4 w-4" />
                                            )}
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            asChild
                                        >
                                            <a
                                                href={shortUrlFromFlash}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <ExternalLink className="h-4 w-4" />
                                            </a>
                                        </Button>
                                    </div>
                                    <p className="mt-3 text-xs text-neutral-400">
                                        Guests links are valid for 30 days.{' '}
                                        <Link
                                            href={register.url()}
                                            className="underline"
                                        >
                                            Sign up
                                        </Link>{' '}
                                        to manage your links permanently.
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </main>

            <footer className="border-t border-neutral-200 py-8 dark:border-neutral-800">
                <div className="container mx-auto px-4 text-center text-sm text-neutral-400">
                    Copyright {new Date().getFullYear()} {'{shiftl}'}. Built for
                    education.
                </div>
            </footer>
        </div>
    );
}
