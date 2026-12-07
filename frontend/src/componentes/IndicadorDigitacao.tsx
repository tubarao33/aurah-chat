import { View, Text, StyleSheet } from 'react-native';
import { cores } from '../tema/cores';

export default function IndicadorDigitacao() {
  return (
    <View
      style={estilos.container}
      accessibilityLiveRegion="polite"
    >
      <View style={estilos.pontos}>
        <View style={estilos.ponto} />
        <View style={estilos.ponto} />
        <View style={estilos.ponto} />
      </View>

      <Text style={estilos.texto}>
        Mariana está digitando...
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 8,
  },

  pontos: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },

  ponto: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: cores.primaria,
  },

  texto: {
    fontSize: 12,
    color: cores.textoSecundario,
    fontStyle: 'italic',
  },
});