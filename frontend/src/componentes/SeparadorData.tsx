import { View, Text, StyleSheet } from 'react-native';
import { cores } from '../tema/cores';

interface Propriedades {
  data: string;
}

function formatarData(data: string): string {
  const dataMensagem = new Date(data);
  const hoje = new Date();
  const ontem = new Date();

  ontem.setDate(hoje.getDate() - 1);

  if (
    dataMensagem.toDateString() === hoje.toDateString()
  ) {
    return 'Hoje';
  }

  if (
    dataMensagem.toDateString() === ontem.toDateString()
  ) {
    return 'Ontem';
  }

  return dataMensagem.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

export default function SeparadorData({
  data,
}: Propriedades) {
  return (
    <View style={estilos.container}>
      <View style={estilos.linha} />

      <Text style={estilos.texto}>
        {formatarData(data)}
      </Text>

      <View style={estilos.linha} />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
    gap: 12,
  },

  linha: {
    flex: 1,
    height: 1,
    backgroundColor: cores.borda,
  },

  texto: {
    fontSize: 12,
    fontWeight: '500',
    color: cores.textoSecundario,
  },
});