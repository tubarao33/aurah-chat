import { useState, useEffect, useRef } from 'react';
import { Alert } from 'react-native';

import type { Mensagem } from '../tipos/mensagem';
import { gerarResposta } from '../dados/respostas';

import {
  listarMensagens,
  cadastrarMensagem,
} from '../servicos/api';

const TEMPO_RESPOSTA = 5000;

export function useChat() {
  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [texto, setTexto] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [digitando, setDigitando] = useState(false);

  const enviando = useRef(false);
  const conectado = useRef(false);
  const ativo = useRef(true);
  const processando = useRef(false);

  const filaRespostas = useRef<string[]>([]);

  const temporizador =
    useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    ativo.current = true;

    async function iniciarConversa() {
      try {
        const dados = await listarMensagens();

        if (ativo.current) {
          setMensagens(dados);
          conectado.current = true;
        }
      } catch (erro) {
        console.error('Erro ao consultar mensagens:', erro);

        if (ativo.current) {
          Alert.alert(
            'Erro de conexão',
            'Verifique se o servidor Laravel está funcionando e reabra o aplicativo.'
          );
        }
      } finally {
        if (ativo.current) {
          setCarregando(false);
        }
      }
    }

    iniciarConversa();

    return () => {
      ativo.current = false;

      if (temporizador.current !== null) {
        clearTimeout(temporizador.current);
      }

      temporizador.current = null;
      filaRespostas.current = [];
    };
  }, []);

  function processarFila() {
    if (processando.current || !ativo.current) {
      return;
    }

    const conteudo = filaRespostas.current.shift();

    if (conteudo === undefined) {
      setDigitando(false);
      return;
    }

    processando.current = true;
    setDigitando(true);

    temporizador.current = setTimeout(async () => {
      try {
        const resposta = await cadastrarMensagem(
          gerarResposta(conteudo),
          'outro'
        );

        if (ativo.current) {
          setMensagens((anteriores) => [
            ...anteriores,
            resposta,
          ]);
        }
      } catch (erro) {
        console.error('Erro ao cadastrar resposta:', erro);

        if (ativo.current) {
          Alert.alert(
            'Erro',
            'Não foi possível receber a resposta da Mariana.'
          );
        }
      } finally {
        temporizador.current = null;
        processando.current = false;

        if (ativo.current) {
          processarFila();
        }
      }
    }, TEMPO_RESPOSTA);
  }

  async function enviarMensagem() {
    const conteudo = texto.trim();

    if (!conteudo || carregando || enviando.current) {
      return;
    }

    if (!conectado.current) {
      Alert.alert(
        'Sem conexão',
        'Inicie o servidor Laravel e reabra o aplicativo.'
      );
      return;
    }

    enviando.current = true;

    try {
      const novaMensagem = await cadastrarMensagem(
        conteudo,
        'eu'
      );

      if (!ativo.current) {
        return;
      }

      setMensagens((anteriores) => [
        ...anteriores,
        novaMensagem,
      ]);

      setTexto((atual) =>
        atual.trim() === conteudo ? '' : atual
      );

      filaRespostas.current.push(conteudo);

      processarFila();
    } catch (erro) {
      console.error('Erro ao enviar mensagem:', erro);

      if (ativo.current) {
        Alert.alert(
          'Erro de envio',
          'Não foi possível confirmar o envio. Verifique a conexão e o histórico.'
        );
      }
    } finally {
      enviando.current = false;
    }
  }

  return {
    mensagens,
    texto,
    setTexto,
    enviarMensagem,
    carregando,
    digitando,
  };
}