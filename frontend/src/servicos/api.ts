import { Platform } from 'react-native';

import type {
  Mensagem,
  Remetente,
} from '../tipos/mensagem';

const URL_API =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:8001/api'
    : 'http://127.0.0.1:8001/api';

export async function listarMensagens(): Promise<Mensagem[]> {
  const resposta = await fetch(`${URL_API}/mensagens`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!resposta.ok) {
    throw new Error('Não foi possível consultar as mensagens.');
  }

  return resposta.json();
}

export async function cadastrarMensagem(
  texto: string,
  remetente: Remetente
): Promise<Mensagem> {
  const resposta = await fetch(`${URL_API}/mensagens`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      texto,
      remetente,
    }),
  });

  if (!resposta.ok) {
    throw new Error('Não foi possível enviar a mensagem.');
  }

  return resposta.json();
}