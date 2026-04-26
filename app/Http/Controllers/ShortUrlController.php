<?php

namespace App\Http\Controllers;

use App\Http\Requests\ShortUrlRequest;
use App\Models\ShortUrl;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ShortUrlController extends Controller
{
    /**
     * Display a listing of the resource for the authenticated user.
     */
    public function index(): Response
    {
        return Inertia::render('dashboard', [
            'urls' => ShortUrl::where('user_id', Auth::id())
                ->latest()
                ->get(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ShortUrlRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $user = Auth::user();

        if ($user) {
            $data['user_id'] = $user->id;
            $data['expires_at'] = null;
            if (empty($data['short_code'])) {
                $data['short_code'] = $this->generateUniqueShortCode();
            }
        } else {
            $data['user_id'] = null;
            $data['expires_at'] = now()->addDays(30);
            $data['short_code'] = $this->generateUniqueShortCode();
        }

        $shortUrl = ShortUrl::create($data);

        if ($user) {
            session()->flash('toast', ['type' => 'success', 'message' => 'URL shortened successfully.']);

            return to_route('dashboard', ['current_team' => $user->currentTeam->slug]);
        }

        session()->flash('short_url', url($shortUrl->short_code));

        return back();
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ShortUrlRequest $request, ShortUrl $shortUrl): RedirectResponse
    {
        $this->authorizeUser($shortUrl);

        $shortUrl->update($request->validated());

        session()->flash('toast', ['type' => 'success', 'message' => 'URL updated successfully.']);

        return to_route('dashboard', ['current_team' => Auth::user()->currentTeam->slug]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ShortUrl $shortUrl): RedirectResponse
    {
        $this->authorizeUser($shortUrl);

        $shortUrl->delete();

        session()->flash('toast', ['type' => 'success', 'message' => 'URL deleted successfully.']);

        return to_route('dashboard', ['current_team' => Auth::user()->currentTeam->slug]);
    }

    /**
     * Redirect to the original URL.
     */
    public function redirect(string $shortCode): RedirectResponse
    {
        $shortUrl = ShortUrl::where('short_code', $shortCode)->firstOrFail();

        if ($shortUrl->isExpired()) {
            abort(410, 'This URL has expired.');
        }

        $shortUrl->increment('clicks');

        return redirect()->away($shortUrl->original_url);
    }

    /**
     * Generate a unique short code of 7 characters.
     */
    protected function generateUniqueShortCode(): string
    {
        do {
            $code = Str::random(7);
        } while (ShortUrl::where('short_code', $code)->exists());

        return $code;
    }

    /**
     * Authorize that the user owns the short URL.
     */
    protected function authorizeUser(ShortUrl $shortUrl): void
    {
        if ($shortUrl->user_id !== Auth::id()) {
            abort(403);
        }
    }
}
