export type Remetente = 'eu' | 'outro';

export interface Mensagem {
  id: string;
  texto: string;
  remetente: Remetente;
  dataEnvio: string;
}