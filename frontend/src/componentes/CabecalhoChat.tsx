import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../tema/cores';
import type { ImageSourcePropType } from 'react-native';

interface Propriedades {
  nome: string;
 foto: ImageSourcePropType;
  online: boolean;
  aoVoltar: () => void;
}

export default function CabecalhoChat({
  nome,
  foto,
  online,
  aoVoltar,
}: Propriedades) {
  return (
    <View style={estilos.container}>
      <TouchableOpacity
        style={estilos.botaoVoltar}
        onPress={aoVoltar}
        accessibilityLabel="Voltar"
        accessibilityRole="button"
      >
        <Ionicons
          name="arrow-back"
          size={24}
          color={cores.primaria}
        />
      </TouchableOpacity>

      <Image
      source={foto}
        style={estilos.foto}
        accessibilityLabel={`Foto de ${nome}`}
      />

      <View style={estilos.informacoes}>
        <Text style={estilos.nome} numberOfLines={1}>
          {nome}
        </Text>

        <View style={estilos.status}>
          <View
            style={[
              estilos.indicador,
              {
                backgroundColor: online
                  ? cores.online
                  : cores.desabilitado,
              },
            ]}
          />

          <Text style={estilos.textoStatus}>
            {online ? 'Online' : 'Offline'}
          </Text>
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.superficie,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: cores.borda,
    gap: 12,
  },

  botaoVoltar: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },

  foto: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: cores.borda,
  },

  informacoes: {
    flex: 1,
  },

  nome: {
    fontSize: 17,
    fontWeight: '600',
    color: cores.texto,
  },

  status: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 6,
  },

  indicador: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  textoStatus: {
    fontSize: 12,
    color: cores.textoSecundario,
  },
});