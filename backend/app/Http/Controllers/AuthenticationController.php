<?php


namespace App\Http\Controllers;


use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;


class AuthenticationController extends Controller {

    public function login(Request $request) {
        $email = $request->input('email');
        $password = $request->input('password');
        if( !is_string($email) || !is_string($password) || $email === '' || $password === '' ) {
            return response()->json( [
                'message' => 'Informe o e-mail e a senha.'
            ], 422 );
        }
        $key = ( mb_strtolower($email) . '|' . $request->ip() );
        if( RateLimiter::tooManyAttempts($key, 5) ) {
            $seconds = RateLimiter::availableIn($key);
            return response()->json( [
                'message' => 'Muitas tentativas de login.',
                'retry_after' => $seconds
            ], 429 );
        }
        $user = User::where('email', $email)->first();
        if( !($user) || !(Hash::check($password, $user->password)) ) {
            RateLimiter::hit($key, 180);
            return response()->json( [
                'message' => 'Credenciais inválidas.'
            ], 401 );
        }
        Auth::guard('web')->login($user);
        RateLimiter::clear($key);
        $request->session()->regenerate();
        return response()->json( [
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role->value,
            ]
        ] );
    }

    public function logout(Request $request) {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
    }

}