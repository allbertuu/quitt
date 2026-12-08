import { Debt } from "@/domain/entities/debt";

export type UpdateDebtPayload = Omit<Partial<Debt>, "id">;

export interface DebtRepository {
  listAll: () => Promise<Debt[]>;
  deleteById: (id: Debt["id"]) => Promise<void>;
  create: (payload: Omit<Debt, "id">) => Promise<void>;
  update: (id: Debt["id"], payload: UpdateDebtPayload) => Promise<void>;
}
