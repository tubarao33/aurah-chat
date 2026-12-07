import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Mensagem } from '../tipos/mensagem';

const CHAVE_MENSAGENS = '@aurah-chat:mensagens';

export async function salvarMensagens(
  mensagens: Mensagem[]
): Promise<void> {
  await AsyncStorage.setItem(
    CHAVE_MENSAGENS,
    JSON.stringify(mensagens)
  );
}

export async function carregarMensagens(): Promise<Mensagem[] | null> {
  const dados = await AsyncStorage.getItem(CHAVE_MENSAGENS);

  if (!dados) {
    return null;
  }

  return JSON.parse(dados) as Mensagem[];
}