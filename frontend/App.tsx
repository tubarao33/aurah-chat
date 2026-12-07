import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import TelaChat from './src/telas/TelaChat';
import TelaConversas from './src/telas/TelaConversas';
import { useChat } from './src/hooks/useChat';

export default function App() {
  const [chatAberto, setChatAberto] = useState(true);

  const chat = useChat();

  const ultimaMensagem =
    chat.mensagens[chat.mensagens.length - 1];

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />

      {chatAberto ? (
        <TelaChat
          chat={chat}
          aoVoltar={() => setChatAberto(false)}
        />
      ) : (
        <TelaConversas
          ultimaMensagem={ultimaMensagem}
          aoAbrirConversa={() => setChatAberto(true)}
        />
      )}
    </SafeAreaProvider>
  );
}