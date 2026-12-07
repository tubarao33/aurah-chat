# Aurah Chat

Aplicativo mobile desenvolvido para o desafio técnico de estágio da Aurah, com a proposta de simular uma conversa entre dois usuários.

O desenvolvimento teve como foco a experiência do usuário, a componentização, a organização do código e o funcionamento das interações.

Como diferencial, foi implementado um backend utilizando PHP e Laravel, integrado ao frontend por meio de uma API REST, com armazenamento das mensagens em um banco de dados SQLite.

## Tecnologias utilizadas

### Frontend

- React Native
- Expo SDK 58
- TypeScript

### Backend

- PHP 8.5
- Laravel 13.45
- SQLite
- API REST

## Funcionalidades

- Cabeçalho com foto, nome e botão de voltar.
- Diferenciação visual entre mensagens enviadas e recebidas.
- Exibição da data e do horário das mensagens.
- Campo de digitação e botão de envio.
- Validação de mensagens vazias.
- Atualização automática da conversa.
- Rolagem automática para a mensagem mais recente.
- Adaptação da interface ao teclado.
- Interface responsiva.
- Indicador de digitação.
- Respostas simuladas após cinco segundos.
- Controle de fila para múltiplas respostas.
- Armazenamento e recuperação do histórico de mensagens.
- Tratamento de erros de conexão.

## Requisitos para execução

- Node.js e npm.
- PHP 8.5 e Composer.
- Extensões PHP pdo_sqlite e sqlite3.
- Android Studio com emulador Android configurado.
- Expo Go compatível com o Expo SDK 58.

O ambiente utilizado durante o desenvolvimento foi Node.js 26.10.0, npm 11.19.1, PHP 8.5.0, Composer 2.9.2 e Android 14 (API 34).

## Instalação

Após baixar o repositório, abra a pasta principal do projeto.

### 1. Configuração do backend

Acesse a pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
composer install
```

Na primeira instalação, crie o arquivo de configuração e gere a chave da aplicação:

```bash
cp .env.example .env
php artisan key:generate
```

Verifique se o arquivo `.env` contém a seguinte configuração:

```env
DB_CONNECTION=sqlite
```

Crie o banco de dados e execute as migrations:

```bash
touch database/database.sqlite
php artisan migrate
```

### 2. Configuração do frontend

Abra outro terminal a partir da pasta principal do projeto e execute:

```bash
cd frontend
npm ci
```

## Como executar o aplicativo

Após concluir a instalação, abra dois terminais separados a partir da pasta principal do projeto.

### Terminal 1 — Backend

```bash
cd backend
php artisan serve --port=8001
```

O servidor Laravel estará disponível em:

```text
http://127.0.0.1:8001
```

Mantenha esse terminal aberto.

### Terminal 2 — Frontend

Abra o emulador Android pelo Android Studio e execute:

```bash
cd frontend
npx expo start --android --port 8085
```

Aguarde o carregamento do aplicativo no emulador.

**Importante:** o backend deve ser iniciado antes do frontend. Os dois terminais devem permanecer em execução durante a utilização do aplicativo.

Após a primeira instalação, basta executar esses dois comandos de inicialização, sem a necessidade de instalar novamente as dependências.

## Integração com a API

A comunicação entre o frontend e o backend é realizada através de requisições HTTP, utilizando o formato JSON.

| Método | Endpoint | Descrição |
|---|---|---|
| GET | /api/mensagens | Consulta as mensagens armazenadas |
| POST | /api/mensagens | Cadastra uma nova mensagem |

O endereço da API configurado para o emulador Android é:

```text
http://10.0.2.2:8001/api
```

O endereço 10.0.2.2 permite que o emulador Android acesse o servidor executado no computador.

A configuração está localizada no arquivo `frontend/src/servicos/api.ts`.

Para verificar o funcionamento do backend:

```bash
curl -i http://127.0.0.1:8001/api/mensagens
```

O resultado esperado é HTTP 200 OK.

## Banco de dados

O SQLite foi escolhido pela simplicidade de configuração e por atender às necessidades do projeto, sem exigir a instalação de um servidor de banco de dados separado.

Cada mensagem possui:

- Identificador.
- Texto.
- Remetente.
- Data e horário de envio.

Na primeira execução, o banco de dados começa vazio. As mensagens são armazenadas conforme a conversa acontece.

Ao fechar e abrir novamente o aplicativo, o histórico é recuperado através da API.

## Testes e validações

Durante o desenvolvimento, foram realizados testes manuais para verificar:

- Envio e recebimento de mensagens.
- Validação de mensagens vazias.
- Envio de múltiplas mensagens.
- Funcionamento do indicador de digitação.
- Rolagem automática.
- Comportamento da interface com o teclado.
- Adaptação a diferentes resoluções de tela.
- Navegação entre telas.
- Persistência e recuperação do histórico.
- Validação das requisições da API.
- Tratamento de falhas de conexão.
- Recuperação da conexão após reiniciar o servidor.
- Instalação do frontend e backend a partir de uma nova cópia do projeto.

Também foram realizadas verificações do código e das configurações do frontend:

```bash
npx tsc --noEmit
npx expo-doctor
```

Resultados obtidos:

- TypeScript: nenhum erro identificado.
- Expo Doctor: 20 de 20 verificações aprovadas.

## Tratamento de erros

Caso ocorra um erro de conexão ou envio de mensagens, verifique se o servidor Laravel está funcionando na porta 8001.

Se o aplicativo tiver sido iniciado antes do backend, reinicie o aplicativo após iniciar o servidor.

## Considerações finais

O projeto foi desenvolvido como uma demonstração técnica de desenvolvimento mobile, aplicando conceitos de componentização, gerenciamento de estado, integração com API REST e persistência de dados.

As respostas são simuladas por regras definidas no frontend. O aplicativo não possui autenticação, comunicação entre usuários reais ou sincronização offline.

Os testes foram realizados no emulador Android.

## Autor

**Vinicius Guerra**

Estudante de Tecnologia em Sistemas para Internet — UTFPR.

Desenvolvido para o desafio técnico de estágio da Aurah.