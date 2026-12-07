import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { cores } from '../tema/cores';
import type { Mensagem } from '../tipos/mensagem';

interface Propriedades {
  ultimaMensagem?: Mensagem;
  aoAbrirConversa: () => void;
}

export default function TelaConversas({
  ultimaMensagem,
  aoAbrirConversa,
}: Propriedades) {
  const horario = ultimaMensagem
    ? new Date(ultimaMensagem.dataEnvio).toLocaleTimeString(
        'pt-BR',
        {
          hour: '2-digit',
          minute: '2-digit',
        }
      )
    : '';

  const descricao = ultimaMensagem
    ? `${ultimaMensagem.remetente === 'eu' ? 'Você: ' : ''}${ultimaMensagem.texto}`
    : 'Inicie uma conversa';

  return (
    <SafeAreaView style={estilos.container}>
      <View style={estilos.cabecalho}>
        <View style={estilos.marca}>
          <Text style={estilos.marcaTexto}>
            aurah chat
          </Text>

          <Ionicons
            name="chatbubbles-outline"
            size={28}
            color={cores.primaria}
          />
        </View>

        <Text style={estilos.titulo}>
          Conversas
        </Text>

        <Text style={estilos.subtitulo}>
          Conecte-se e continue suas conversas.
        </Text>
      </View>

      <View style={estilos.conteudo}>
        <Text style={estilos.secao}>
          CONVERSAS RECENTES
        </Text>

        <TouchableOpacity
          style={estilos.conversa}
          onPress={aoAbrirConversa}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Abrir conversa com Mariana Costa"
        >
          <View style={estilos.avatar}>
            <Image
              source={require('../../assets/imagens/mariana.jpg')}
              style={estilos.foto}
            />

            <View style={estilos.online} />
          </View>

          <View style={estilos.informacoes}>
            <View style={estilos.linhaNome}>
              <Text
                style={estilos.nome}
                numberOfLines={1}
              >
                Mariana Costa
              </Text>

              <Text style={estilos.horario}>
                {horario}
              </Text>
            </View>

            <Text
              style={estilos.descricao}
              numberOfLines={1}
            >
              {descricao}
            </Text>

            <Text style={estilos.status}>
              Online
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={20}
            color={cores.primaria}
          />
        </TouchableOpacity>
      </View>

      <View style={estilos.rodape}>
        <Ionicons
          name="chatbubbles"
          size={24}
          color={cores.primaria}
        />

        <Text style={estilos.rodapeTexto}>
          Conversas
        </Text>
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.fundo,
  },

  cabecalho: {
    backgroundColor: cores.superficie,
    paddingHorizontal: 24,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: cores.borda,
  },

  marca: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },

  marcaTexto: {
    fontSize: 20,
    fontWeight: '700',
    color: cores.primaria,
    letterSpacing: 0.5,
  },

  titulo: {
    fontSize: 30,
    fontWeight: '700',
    color: cores.texto,
  },

  subtitulo: {
    fontSize: 14,
    color: cores.textoSecundario,
    marginTop: 6,
  },

  conteudo: {
    flex: 1,
    padding: 20,
  },

  secao: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    color: cores.textoSecundario,
    marginBottom: 14,
  },

  conversa: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.superficie,
    padding: 16,
    borderRadius: 18,
    gap: 12,
    borderWidth: 1,
    borderColor: cores.borda,
  },

  avatar: {
    position: 'relative',
  },

  foto: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },

  online: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: cores.online,
    borderWidth: 2,
    borderColor: cores.branco,
  },

  informacoes: {
    flex: 1,
    minWidth: 0,
  },

  linhaNome: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  nome: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: cores.texto,
  },

  horario: {
    fontSize: 11,
    color: cores.textoSecundario,
  },

  descricao: {
    fontSize: 13,
    color: cores.textoSecundario,
    marginTop: 5,
  },

  status: {
    fontSize: 11,
    color: '#16803C',
    marginTop: 5,
  },

  rodape: {
    alignItems: 'center',
    backgroundColor: cores.superficie,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
    gap: 4,
  },

  rodapeTexto: {
    fontSize: 12,
    fontWeight: '600',
    color: cores.primaria,
  },
});