<?php


namespace App\Models;


use Illuminate\Foundation\Auth\User as Authenticatable;
use App\Enums\UserRole;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Notifications\Notifiable;


class User extends Authenticatable {

    use HasFactory, Notifiable;

    protected $fillable = [
        'cpf',
        'name', 
        'email',
        'password'
    ];

    protected $hidden = [
        'password',
        'remember_token'
    ];

    public function company(): BelongsTo {
        return $this->belongsTo(Company::class);
    }

    public function movements(): HasMany {
        return $this->hasMany(Movement::class);
    }

    public function loginChallenges(): HasMany {
        return $this->hasMany(LoginChallenge::class);
    }

    protected function casts(): array {
        return [
            'password' => 'hashed',
            'role' => UserRole::class
        ];
    }

}