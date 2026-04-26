import { Head, useForm } from '@inertiajs/react';
import { Copy, Check, ExternalLink, Pencil, Trash2, Plus } from 'lucide-react';
import { useState } from 'react';
import AppShell from '@/components/app-shell';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardTitle,
} from '@/components/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { shorten } from '@/routes';
import urls_routes from '@/routes/urls';

const breadcrumbs = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

interface ShortUrl {
    id: number;
    original_url: string;
    short_code: string;
    clicks: number;
    created_at: string;
}

export default function Dashboard({ urls }: { urls: ShortUrl[] }) {
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [editingUrl, setEditingUrl] = useState<ShortUrl | null>(null);

    const {
        data,
        setData,
        post,
        patch,
        delete: destroy,
        processing,
        errors,
        reset,
    } = useForm({
        original_url: '',
        short_code: '',
    });

    const copyToClipboard = (text: string, id: number) => {
        navigator.clipboard.writeText(text);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingUrl) {
            patch(urls_routes.update.url(editingUrl.id), {
                onSuccess: () => {
                    setEditingUrl(null);
                    reset();
                },
            });
        } else {
            post(shorten.url(), {
                onSuccess: () => {
                    setIsCreateModalOpen(false);
                    reset();
                },
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this link?')) {
            destroy(urls_routes.destroy.url(id));
        }
    };

    const openEditModal = (url: ShortUrl) => {
        setEditingUrl(url);
        setData({
            original_url: url.original_url,
            short_code: url.short_code,
        });
    };

    return (
        <AppShell breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex flex-col gap-8 p-4 md:p-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">
                            Your Links
                        </h1>
                        <p className="text-neutral-500">
                            Manage and track your shortened URLs.
                        </p>
                    </div>

                    <Dialog
                        open={isCreateModalOpen || !!editingUrl}
                        onOpenChange={(open) => {
                            if (!open) {
                                setIsCreateModalOpen(false);
                                setEditingUrl(null);
                                reset();
                            }
                        }}
                    >
                        <DialogTrigger asChild>
                            <Button
                                onClick={() => setIsCreateModalOpen(true)}
                                className="gap-2"
                            >
                                <Plus className="h-4 w-4" /> Create New Link
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>
                                    {editingUrl
                                        ? 'Edit Link'
                                        : 'Create New Link'}
                                </DialogTitle>
                                <DialogDescription>
                                    {editingUrl
                                        ? 'Update your link details below.'
                                        : 'Enter a long URL to shorten it.'}
                                </DialogDescription>
                            </DialogHeader>
                            <form onSubmit={submit} className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="original_url">
                                        Original URL
                                    </Label>
                                    <Input
                                        id="original_url"
                                        type="url"
                                        placeholder="https://example.com/very-long-url"
                                        value={data.original_url}
                                        onChange={(e) =>
                                            setData(
                                                'original_url',
                                                e.target.value,
                                            )
                                        }
                                        required
                                    />
                                    {errors.original_url && (
                                        <p className="text-sm text-red-500">
                                            {errors.original_url}
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="short_code">
                                        Custom Short Code (Optional)
                                    </Label>
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-neutral-400">
                                            {window.location.origin}/
                                        </span>
                                        <Input
                                            id="short_code"
                                            placeholder="my-link"
                                            value={data.short_code}
                                            onChange={(e) =>
                                                setData(
                                                    'short_code',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                    <p className="text-xs text-neutral-500">
                                        Leave empty to auto-generate.
                                    </p>
                                    {errors.short_code && (
                                        <p className="text-sm text-red-500">
                                            {errors.short_code}
                                        </p>
                                    )}
                                </div>
                                <DialogFooter>
                                    <Button type="submit" disabled={processing}>
                                        {editingUrl
                                            ? 'Update Link'
                                            : 'Shorten URL'}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                <div className="grid gap-4">
                    {urls.length === 0 ? (
                        <Card className="border-dashed">
                            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-xl font-bold text-neutral-400 dark:bg-neutral-800">
                                    L
                                </div>
                                <CardTitle className="mb-2">
                                    No links yet
                                </CardTitle>
                                <CardDescription className="max-w-xs">
                                    You haven't created any shortened links yet.
                                    Click the button above to get started.
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ) : (
                        urls.map((url) => (
                            <Card key={url.id} className="overflow-hidden">
                                <CardContent className="p-0">
                                    <div className="flex flex-col md:flex-row md:items-center">
                                        <div className="flex-1 border-b border-neutral-100 p-4 md:border-r md:border-b-0 md:p-6 dark:border-neutral-800">
                                            <div className="mb-1 flex items-center gap-2">
                                                <span className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                                                    {window.location.host}/
                                                    {url.short_code}
                                                </span>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    onClick={() =>
                                                        copyToClipboard(
                                                            `${window.location.origin}/${url.short_code}`,
                                                            url.id,
                                                        )
                                                    }
                                                >
                                                    {copiedId === url.id ? (
                                                        <Check className="h-4 w-4 text-green-500" />
                                                    ) : (
                                                        <Copy className="h-4 w-4" />
                                                    )}
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    asChild
                                                >
                                                    <a
                                                        href={`/${url.short_code}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <ExternalLink className="h-4 w-4" />
                                                    </a>
                                                </Button>
                                            </div>
                                            <p
                                                className="max-w-md truncate text-sm text-neutral-500"
                                                title={url.original_url}
                                            >
                                                {url.original_url}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between bg-neutral-50/50 p-4 md:p-6 dark:bg-neutral-900/50">
                                            <div className="flex flex-col px-4 text-center">
                                                <span className="text-2xl font-bold">
                                                    {url.clicks}
                                                </span>
                                                <span className="text-xs font-medium tracking-wider text-neutral-500 uppercase">
                                                    Clicks
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    onClick={() =>
                                                        openEditModal(url)
                                                    }
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="text-red-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950"
                                                    onClick={() =>
                                                        handleDelete(url.id)
                                                    }
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    )}
                </div>
            </div>
        </AppShell>
    );
}
