<?php


namespace App\Http\Controllers;


use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;


class SessionController extends Controller {

    public function current(Request $request) : JsonResponse {
        $user = $request->user();
        return response()->json( [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role->value,
            'company' => $user->company->name
        ] );
    }

}