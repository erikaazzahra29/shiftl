<?php

use App\Http\Controllers\ShortUrlController;
use App\Http\Controllers\Teams\TeamInvitationController;
use App\Http\Middleware\EnsureTeamMembership;
use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::post('/shorten', [ShortUrlController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('shorten');

Route::prefix('{current_team}')
    ->middleware(['auth', 'verified', EnsureTeamMembership::class])
    ->group(function () {
        Route::get('dashboard', [ShortUrlController::class, 'index'])->name('dashboard');
    });

Route::middleware(['auth', 'verified'])->group(function () {
    Route::patch('/urls/{shortUrl}', [ShortUrlController::class, 'update'])->name('urls.update');
    Route::delete('/urls/{shortUrl}', [ShortUrlController::class, 'destroy'])->name('urls.destroy');
});

Route::middleware(['auth'])->group(function () {
    Route::get('invitations/{invitation}/accept', [TeamInvitationController::class, 'accept'])->name('invitations.accept');
});

require __DIR__.'/settings.php';

// Redirection route - MUST BE LAST
Route::get('/{shortCode}', [ShortUrlController::class, 'redirect'])->name('redirect');
