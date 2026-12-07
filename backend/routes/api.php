<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MensagemController;

Route::get('/mensagens', [MensagemController::class, 'listar']);

Route::post('/mensagens', [MensagemController::class, 'cadastrar']);
