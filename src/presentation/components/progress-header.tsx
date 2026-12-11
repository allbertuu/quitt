import { formatCurrency } from "@/utils/format-currency";
import { Text, View } from "react-native";

interface ProgressHeaderProps {
  totalPaid: number;
  totalRemaining: number;
  progressPercentage: number;
}

export function ProgressHeader({
  totalPaid,
  totalRemaining,
  progressPercentage,
}: ProgressHeaderProps) {
  return (
    <View className="mb-6">
      {/* Card Principal */}
      <View className="bg-card dark:bg-zinc-800 border border-border dark:border-zinc-800 rounded-3xl p-5">
        {/* Cabeçalho do Card */}
        <View className="flex-row justify-between mb-5">
          <Text className="text-lg font-bold text-foreground dark:text-white/90">
            Progresso Geral
          </Text>

          <View className="self-end">
            <Text className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              {progressPercentage.toFixed(0)}% quitado
            </Text>
          </View>
        </View>

        {/* Barra de Progresso */}
        <View className="mb-2">
          <View className="h-3 w-full bg-secondary dark:bg-zinc-700 rounded-full overflow-hidden">
            <View
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            />
          </View>
        </View>

        {/* Métricas de Valores (Duas Colunas) */}
        <View className="flex-row justify-between items-end mt-1">
          <View>
            <Text className="text-sm text-muted-foreground dark:text-white/60 mb-1">
              Já quitado
            </Text>
            <Text className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {formatCurrency(totalPaid)}
            </Text>
          </View>

          <View className="items-end">
            <Text className="text-sm text-muted-foreground dark:text-white/60 mb-1">
              Ainda resta
            </Text>
            <Text className="text-xl font-bold text-foreground dark:text-white/90">
              {formatCurrency(totalRemaining)}
            </Text>
          </View>
        </View>
      </View>

      {/* <RecentPaymentDelta /> */}
    </View>
  );
}
