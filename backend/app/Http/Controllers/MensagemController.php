<?php

namespace App\Http\Controllers;

use App\Models\Mensagem;
use Illuminate\Http\Request;

class MensagemController extends Controller
{
    public function listar()
    {
        $mensagens = Mensagem::orderBy('id')->get();

        return response()->json(
            $mensagens->map(
                fn (Mensagem $mensagem) => $this->formatar($mensagem)
            )
        );
    }

    public function cadastrar(Request $request)
    {
        $dados = $request->validate([
            'texto' => 'required|string|max:2000',
            'remetente' => 'required|in:eu,outro',
        ]);

        $mensagem = Mensagem::create([
            'texto' => $dados['texto'],
            'remetente' => $dados['remetente'],
            'data_envio' => now(),
        ]);

        return response()->json(
            $this->formatar($mensagem),
            201
        );
    }

    private function formatar(Mensagem $mensagem): array
    {
        return [
            'id' => (string) $mensagem->id,
            'texto' => $mensagem->texto,
            'remetente' => $mensagem->remetente,
            'dataEnvio' => $mensagem->data_envio->toISOString(),
        ];
    }
}