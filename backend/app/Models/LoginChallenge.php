<?php


namespace App\Models;


use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;


class LoginChallenge extends Model {

    use HasFactory;

    protected $fillable = [
        'hash',
        'attempts',
        'expires_at',
        'resend_available_at',
        'resend_count',
        'consumed_at',
        'locked_at',
        'user_id'
    ];

    public function user(): BelongsTo {
        return $this->belongsTo(User::class);
    }

}