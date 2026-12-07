<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Mensagem extends Model
{
    protected $table = 'mensagens';

    protected $fillable = [
        'texto',
        'remetente',
        'data_envio',
    ];

    protected $casts = [
        'data_envio' => 'datetime',
    ];
}