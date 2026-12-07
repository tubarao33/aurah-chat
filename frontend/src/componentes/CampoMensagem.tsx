import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { cores } from '../tema/cores';

interface Propriedades {
  texto: string;
  aoDigitar: (texto: string) => void;
  aoEnviar: () => void;
}

export default function CampoMensagem({
  texto,
  aoDigitar,
  aoEnviar,
}: Propriedades) {
  const podeEnviar = texto.trim().length > 0;

  return (
    <View style={estilos.container}>
      <TextInput
        style={estilos.campo}
        placeholder="Digite uma mensagem..."
        placeholderTextColor={cores.textoSecundario}
        value={texto}
        onChangeText={aoDigitar}
        multiline
        maxLength={2000}
        accessibilityLabel="Digite sua mensagem"
      />

      <TouchableOpacity
        style={[
          estilos.botao,
          !podeEnviar && estilos.botaoDesabilitado,
        ]}
        onPress={aoEnviar}
        disabled={!podeEnviar}
        activeOpacity={0.7}
        accessibilityLabel="Enviar mensagem"
        accessibilityRole="button"
        accessibilityState={{
          disabled: !podeEnviar,
        }}
      >
        <Ionicons
          name="send"
          size={21}
          color={cores.branco}
        />
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: cores.superficie,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
    gap: 10,
  },

  campo: {
    flex: 1,
    minHeight: 48,
    maxHeight: 120,
    backgroundColor: cores.fundo,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: cores.borda,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: cores.texto,
    textAlignVertical: 'center',
  },

  botao: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
  },

  botaoDesabilitado: {
    backgroundColor: cores.desabilitado,
  },
});