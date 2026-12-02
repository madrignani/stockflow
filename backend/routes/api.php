<?php


use App\Http\Controllers\AuthenticationController;
use App\Http\Controllers\SessionController;
use Illuminate\Support\Facades\Route;


Route::post('/login', [AuthenticationController::class, 'login']);

Route::middleware('auth:sanctum')->group( function() {        
    Route::get('/me', [SessionController::class, 'current']);
    Route::post('/logout', [AuthenticationController::class, 'logout']);
} );