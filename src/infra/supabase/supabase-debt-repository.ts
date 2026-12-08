import { DebtRepository, UpdateDebtPayload } from "@/domain/repositories/debt-repository";
import { supabaseClient } from "./client";
import { Debt } from "@/domain/entities/debt";

export class SupabaseDebtRepository implements DebtRepository {
  async update(
    debtId: Debt["id"],
    payload: UpdateDebtPayload,
  ): Promise<void> {
    const { error } = await supabaseClient
      .from("debts")
      .update(payload)
      .eq("id", debtId);

    if (error) {
      throw new Error(error.message);
    }
  }

  async deleteById(id: Debt["id"]): Promise<void> {
    const { error } = await supabaseClient.from("debts").delete().eq("id", id);

    if (error) {
      throw new Error(error.message);
    }
  }

  async create(newDebt: Omit<Debt, "id">): Promise<void> {
    const { error } = await supabaseClient.from("debts").insert(newDebt);

    if (error) {
      throw new Error(error.message);
    }
  }

  async listAll(): Promise<Debt[]> {
    const { data, error } = await supabaseClient.from("debts").select();

    if (error) {
      throw new Error(error.message);
    }

    return data as Debt[];
  }
}
