export type Priority = 'alta' | 'media' | 'baixa';

export interface ICard {
  id: number;
  name: string;
  description: string;
  priority: Priority;
  checked: boolean;
}

export type NovoCard = Omit<ICard, 'id'>;
