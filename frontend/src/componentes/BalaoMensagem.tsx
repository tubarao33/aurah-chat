import { View, Text, StyleSheet } from 'react-native';
import type { Mensagem } from '../tipos/mensagem';
import { cores } from '../tema/cores';

interface Propriedades {
  mensagem: Mensagem;
}

export default function BalaoMensagem({
  mensagem,
}: Propriedades) {
  const enviada = mensagem.remetente === 'eu';

  const horario = new Date(
    mensagem.dataEnvio
  ).toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <View
      style={[
        estilos.container,
        enviada
          ? estilos.alinhamentoDireita
          : estilos.alinhamentoEsquerda,
      ]}
    >
      <View
        style={[
          estilos.balao,
          enviada
            ? estilos.enviada
            : estilos.recebida,
        ]}
      >
        <Text
          style={[
            estilos.texto,
            enviada && estilos.textoEnviado,
          ]}
        >
          {mensagem.texto}
        </Text>

        <Text
          style={[
            estilos.horario,
            enviada && estilos.horarioEnviado,
          ]}
        >
          {horario}
        </Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 5,
  },

  alinhamentoDireita: {
    alignItems: 'flex-end',
  },

  alinhamentoEsquerda: {
    alignItems: 'flex-start',
  },

  balao: {
    maxWidth: '80%',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 18,
  },

  enviada: {
    backgroundColor: cores.mensagemEnviada,
    borderBottomRightRadius: 4,
  },

  recebida: {
    backgroundColor: cores.mensagemRecebida,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: cores.borda,
  },

  texto: {
    fontSize: 15,
    lineHeight: 22,
    color: cores.texto,
  },

  textoEnviado: {
    color: cores.branco,
  },

  horario: {
    fontSize: 11,
    color: '#626779',
    alignSelf: 'flex-end',
    marginTop: 5,
  },

  horarioEnviado: {
    color: cores.branco,
  },
});