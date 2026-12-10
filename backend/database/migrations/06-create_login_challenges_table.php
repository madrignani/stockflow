<?php


use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;


return new class extends Migration {

    public function up(): void {
        Schema::create( 'login_challenges', function(Blueprint $table) { 
            $table->id();
            $table->string('hash');
            $table->unsignedInteger('attempts');
            $table->timestamp('expires_at');
            $table->timestamp('resend_available_at');
            $table->unsignedInteger('resend_count');
            $table->timestamp('consumed_at')->nullable();
            $table->timestamp('locked_at')->nullable();
            $table->timestamps();
            $table->foreignId('user_id')
                ->constrained()
                ->restrictOnDelete();
        } );
    }

    public function down(): void {
        Schema::dropIfExists('login_challenges');
    }

};