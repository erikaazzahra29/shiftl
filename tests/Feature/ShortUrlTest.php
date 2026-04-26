<?php

use App\Models\ShortUrl;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('guest can shorten a url', function () {
    $response = $this->withoutMiddleware()->post(route('shorten'), [
        'original_url' => 'https://google.com',
    ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('short_urls', [
        'original_url' => 'https://google.com',
        'user_id' => null,
    ]);

    $shortUrl = ShortUrl::first();
    expect($shortUrl->expires_at)->not->toBeNull();
});

test('user can shorten a url with custom code', function () {
    $user = User::factory()->create();
    $user->load('currentTeam');

    $response = $this->actingAs($user)
        ->withoutMiddleware()
        ->post(route('shorten'), [
            'original_url' => 'https://laravel.com',
            'short_code' => 'mylink',
        ]);

    $response->assertRedirect(route('dashboard', ['current_team' => $user->currentTeam->slug]));
    $this->assertDatabaseHas('short_urls', [
        'original_url' => 'https://laravel.com',
        'short_code' => 'mylink',
        'user_id' => $user->id,
        'expires_at' => null,
    ]);
});

test('redirect works and increments clicks', function () {
    $shortUrl = ShortUrl::factory()->create([
        'original_url' => 'https://example.com',
        'short_code' => 'abc123',
        'clicks' => 0,
    ]);

    $response = $this->get('/abc123');

    $response->assertRedirect('https://example.com');
    expect($shortUrl->fresh()->clicks)->toBe(1);
});

test('expired url redirect fails', function () {
    $shortUrl = ShortUrl::factory()->create([
        'short_code' => 'expired',
        'expires_at' => now()->subDay(),
    ]);

    $response = $this->get('/expired');

    $response->assertStatus(410);
});
