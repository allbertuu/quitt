import { EmptyMessageCard } from "@/presentation/components/empty-message-card";
import { ErrorMessageCard } from "@/presentation/components/error-message-card";
import { UserDebtItem } from "@/presentation/components/user-debt-item";
import { Host, Icon } from "@expo/ui";
import { cn } from "cn";
import { useMemo, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { sortIcon } from "./icons";
import { Button } from "./ui/button";

interface DebtListItem {
  id: number;
  name: string;
  category: string | null;
  interest: number | null;
  totalValue: number;
  isPaid: boolean;
}

type SortableDebtOptions = "interest" | "totalValue";

interface UserDebtsListProps {
  debts: DebtListItem[];
  isPending: boolean;
  error: string | null;
  onRetry: () => void | Promise<unknown>;
  onDeleteDebt: (id: number) => Promise<void>;
  onUpdateDebt: (id: number, isPaid: boolean) => Promise<void>;
}

export function UserDebtsList({
  debts,
  isPending,
  error,
  onRetry,
  onDeleteDebt,
  onUpdateDebt,
}: UserDebtsListProps) {
  const [sortBy, setSortBy] = useState<SortableDebtOptions>("interest");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  const sortedData = useMemo(() => {
    return [...debts].sort((a, b) => {
      if (a.isPaid !== b.isPaid) {
        return a.isPaid ? 1 : -1;
      }

      const valueA = a[sortBy];
      const valueB = b[sortBy];

      if (valueA == null && valueB == null) return 0;
      if (valueA == null) return 1;
      if (valueB == null) return -1;

      if (sortOrder === "asc") {
        return valueA - valueB;
      } else {
        return valueB - valueA;
      }
    });
  }, [debts, sortBy, sortOrder]);

  const numberOfDebtsRemaining = debts.filter((debt) => !debt.isPaid).length;

  if (error) {
    return <ErrorMessageCard onTryAgain={onRetry}>{error}</ErrorMessageCard>;
  }

  return (
    <>
      <View className="flex flex-row justify-between mb-2">
        <Text className="text-lg font-bold text-foreground dark:text-white/80">
          Suas dívidas
        </Text>

        <View
          className="flex-row gap-2
        "
        >
          <Text className="text-muted-foreground text-base dark:text-white/60">
            {numberOfDebtsRemaining} restante
            {numberOfDebtsRemaining > 1 && "s"}
          </Text>

          {/* Botão de Direção */}
          <TouchableOpacity hitSlop={16} onPress={toggleSortOrder}>
            <Host matchContents>
              <Icon name={sortIcon} color="#959595" />
            </Host>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={sortedData}
        renderItem={({ item: debt, index }) => (
          <UserDebtItem
            id={debt.id}
            name={debt.name}
            category={debt.category}
            interest={debt.interest}
            totalValue={debt.totalValue}
            isPaid={debt.isPaid}
            isRefreshing={isPending}
            isFirstItem={index === 0}
            onDeleteDebt={onDeleteDebt}
            onUpdateDebt={onUpdateDebt}
          />
        )}
        keyExtractor={(debt) => String(debt.id)}
        contentContainerClassName="pb-6 pt-2"
        ListEmptyComponent={<EmptyMessageCard />}
        onRefresh={onRetry}
        refreshing={isPending}
        initialNumToRender={6}
      />

      <View className="my-2 pr-12">
        <Text className="text-base text-muted-foreground dark:text-white/60 mb-2">
          Minha estratégia:
        </Text>

        <View className="flex-row items-center gap-2 mb-3">
          <SortButton
            label={`Avalanche\n(eficiente)`}
            targetSortBy="interest"
            currentSortBy={sortBy}
            onPress={() => {
              setSortOrder("desc");
              setSortBy("interest");
            }}
          />

          <SortButton
            label={`Bola de neve\n(recompensadora)`}
            targetSortBy="totalValue"
            currentSortBy={sortBy}
            onPress={() => {
              setSortOrder("asc");
              setSortBy("totalValue");
            }}
          />
        </View>
      </View>
    </>
  );
}

interface SortButtonProps {
  label: string;
  currentSortBy: SortableDebtOptions;
  targetSortBy: SortableDebtOptions;
  onPress: () => void;
}

function SortButton({
  label,
  currentSortBy,
  targetSortBy,
  onPress,
}: SortButtonProps) {
  return (
    <Button
      className={cn(
        "flex-1 border border-secondary-foreground/30 dark:border-secondary/30",
        currentSortBy === targetSortBy ? "bg-emerald-600" : "bg-transparent",
      )}
      labelStyle={
        currentSortBy === targetSortBy
          ? "text-white"
          : "text-zinc-950 dark:text-white/70"
      }
      onPress={onPress}
      label={label}
      size="sm"
    />
  );
}
