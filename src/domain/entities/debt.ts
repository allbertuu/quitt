export interface Debt {
  id: number;
  name: string;
  category: string | null;
  interest: number | null;
  total_value: number;
  is_paid: boolean;
}
