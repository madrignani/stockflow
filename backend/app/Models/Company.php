<?php


namespace App\Models;


use Illuminate\Database\Eloquent\Model;
use App\Enums\CompanyStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;


class Company extends Model {

    use HasFactory;

    protected $fillable = [
        'cnpj',
        'name',
        'status'
    ];

    public function users(): HasMany {
        return $this->hasMany(User::class);
    }

    public function categories(): HasMany {
        return $this->hasMany(Category::class);
    }

    public function products(): HasMany {
        return $this->hasMany(Product::class);
    }

    protected function casts(): array {
        return [
            'status' => CompanyStatus::class
        ];
    }

}