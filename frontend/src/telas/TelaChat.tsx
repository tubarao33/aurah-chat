import { useRef } from 'react';

import {
  View,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import CabecalhoChat from '../componentes/CabecalhoChat';
import BalaoMensagem from '../componentes/BalaoMensagem';
import CampoMensagem from '../componentes/CampoMensagem';
import IndicadorDigitacao from '../componentes/IndicadorDigitacao';
import SeparadorData from '../componentes/SeparadorData';

import type { useChat } from '../hooks/useChat';
import { cores } from '../tema/cores';
import type { Mensagem } from '../tipos/mensagem';

interface Propriedades {
  aoVoltar: () => void;
  chat: ReturnType<typeof useChat>;
}

export default function TelaChat({
  aoVoltar,
  chat,
}: Propriedades) {
  const {
    mensagens,
    texto,
    setTexto,
    enviarMensagem,
    digitando,
  } = chat;

  const listaRef = useRef<FlatList<Mensagem>>(null);

  function rolarParaFinal() {
    listaRef.current?.scrollToEnd({
      animated: true,
    });
  }

  function deveExibirData(indice: number): boolean {
    if (indice === 0) {
      return true;
    }

    const dataAtual = new Date(
      mensagens[indice].dataEnvio
    ).toDateString();

    const dataAnterior = new Date(
      mensagens[indice - 1].dataEnvio
    ).toDateString();

    return dataAtual !== dataAnterior;
  }

  return (
    <SafeAreaView style={estilos.container}>
      <KeyboardAvoidingView
        style={estilos.conteudo}
        behavior={
          Platform.OS === 'ios' ? 'padding' : undefined
        }
      >
        <CabecalhoChat
          nome="Mariana Costa"
          foto={require('../../assets/imagens/mariana.jpg')}
          online={true}
          aoVoltar={aoVoltar}
        />

        <View style={estilos.conversa}>
          <FlatList
            ref={listaRef}
            data={mensagens}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <View>
                {deveExibirData(index) && (
                  <SeparadorData data={item.dataEnvio} />
                )}

                <BalaoMensagem mensagem={item} />
              </View>
            )}
            contentContainerStyle={estilos.lista}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={rolarParaFinal}
            onLayout={rolarParaFinal}
            keyboardShouldPersistTaps="handled"
          />
        </View>

        {digitando && (
          <View style={estilos.areaDigitacao}>
            <IndicadorDigitacao />
          </View>
        )}

        <CampoMensagem
          texto={texto}
          aoDigitar={setTexto}
          aoEnviar={enviarMensagem}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.superficie,
  },

  conteudo: {
    flex: 1,
  },

  conversa: {
    flex: 1,
    backgroundColor: cores.fundo,
  },

  lista: {
    paddingHorizontal: 16,
    paddingVertical: 18,
    flexGrow: 1,
    justifyContent: 'flex-end',
  },

  areaDigitacao: {
    backgroundColor: cores.fundo,
    paddingHorizontal: 16,
  },
});