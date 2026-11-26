export type Priority = 'alta' | 'media' | 'baixa';

export interface ICard {
  id: number;
  name: string;
  description: string;
  priority: Priority;
  checked: boolean;
}

// Item ainda não salvo: o id é gerado pelo servidor.
export type NovoCard = Omit<ICard, 'id'>;
