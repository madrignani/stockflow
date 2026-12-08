<?php


use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;


return new class extends Migration {
    
    public function up(): void {
        Schema::create( 'products', function (Blueprint $table) {
            $table->id();
            $table->string('sku', 40);
            $table->string('name', 70);
            $table->text('description')->nullable();
            $table->unsignedInteger('minimum_stock')->default(0);
            $table->unsignedInteger('stock')->default(0);
            $table->timestamps();
            $table->foreignId('company_id')
                ->constrained()
                ->restrictOnDelete();
            $table->foreignId('category_id');
            $table->foreign( ['category_id', 'company_id'] )
                ->references( ['id', 'company_id'] )
                ->on('categories')
                ->restrictOnDelete();
            $table->unique( ['company_id', 'sku'] );
            $table->unique( ['id', 'company_id'] );
        } );
    }

    public function down(): void {
        Schema::dropIfExists('products');
    }

};