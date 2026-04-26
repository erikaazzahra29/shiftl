<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DeletedUsersLog extends Model
{
    protected $table = 'deleted_users_log';

    protected $fillable = [
        'email',
    ];

    public const UPDATED_AT = null;
}
