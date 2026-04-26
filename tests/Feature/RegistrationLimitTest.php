<?php

use App\Models\DeletedUsersLog;
use App\Models\ShortUrl;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('user registration is blocked after 3 deletions', function () {
    $email = 'test@example.com';

    // Log 3 deletions
    DeletedUsersLog::create(['email' => $email]);
    DeletedUsersLog::create(['email' => $email]);
    DeletedUsersLog::create(['email' => $email]);

    $response = $this->withoutMiddleware()
        ->post('/register', [
            'name' => 'Test User',
            'email' => $email,
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

    // Validation fails, so user is not created
    $this->assertDatabaseMissing('users', ['email' => $email]);
});

test('account deletion logs email and removes urls', function () {
    $user = User::factory()->create();
    $url = ShortUrl::factory()->create(['user_id' => $user->id]);

    $response = $this->actingAs($user)
        ->withoutMiddleware()
        ->delete(route('profile.destroy'), [
            'password' => 'password',
        ]);

    $this->assertDatabaseMissing('users', ['id' => $user->id]);
    $this->assertDatabaseMissing('short_urls', ['id' => $url->id]);
    $this->assertDatabaseHas('deleted_users_log', ['email' => $user->email]);
});
