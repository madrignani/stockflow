<?php


namespace App\Models;


use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;


class Product extends Model {

    use HasFactory;

    protected $fillable = [
        'sku',
        'name',
        'description', 
        'minimum_stock', 
        'category_id'
    ];

    public function company(): BelongsTo {
        return $this->belongsTo(Company::class);
    }

    public function category(): BelongsTo {
        return $this->belongsTo(Category::class);
    }

    public function movements(): HasMany {
        return $this->hasMany(Movement::class);
    }

}