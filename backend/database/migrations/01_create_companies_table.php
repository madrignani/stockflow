<?php


use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;


return new class extends Migration {
    
    public function up(): void {
        Schema::create( 'companies', function(Blueprint $table) {
            $table->id();
            $table->char('cnpj', 14)->nullable()->unique();
            $table->string('name', 70);
            $table->enum( 'status', ['active', 'inactive'] );
            $table->timestamps();
        } );
    }

    public function down(): void {
        Schema::dropIfExists('companies');
    }

};