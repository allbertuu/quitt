import {
  zodAddDebtFormSchema,
  type ZodAddDebtFormSchema,
} from "@/infra/zod/add-debt-form-schema";
import { zodResolver } from "@/infra/zod/resolver";
import { AddDebtBottomSheet } from "@/presentation/components/add-debt-bottom-sheet";
import { AddDebtButton } from "@/presentation/components/add-debt-button";
import {
  AddDebtForm,
  type AddDebtFormValues,
} from "@/presentation/components/add-debt-form";
import { ProgressHeader } from "@/presentation/components/progress-header";
import { ErrorModal } from "@/presentation/components/ui/error-modal";
import { UserDebtsList } from "@/presentation/components/user-debts-list";
import { UserDebtsProvider } from "@/presentation/contexts/user-debts";
import { useUserDebts } from "@/presentation/hooks/use-user-debts";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { StatusBar, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <UserDebtsProvider>
      <HomeContent />
    </UserDebtsProvider>
  );
}

function HomeContent() {
  const {
    debts,
    isPending,
    error,
    refetch,
    createDebt,
    deleteDebt,
    updateDebt,
  } = useUserDebts();
  const [isAddDebtOpen, setIsAddDebtOpen] = useState(false);
  const {
    control,
    handleSubmit,
    reset: resetForm,
    setValue,
    trigger,
    formState: { errors: formErrors, isSubmitted },
  } = useForm<ZodAddDebtFormSchema>({
    resolver: zodResolver(zodAddDebtFormSchema),
    defaultValues: {
      name: "",
      category: "",
      interest: "",
      totalValue: "",
    },
  });
  const watchedValues = useWatch({ control });

  const formValues: AddDebtFormValues = {
    name: watchedValues.name ?? "",
    category: watchedValues.category ?? "",
    interest: watchedValues.interest ?? "",
    totalValue: watchedValues.totalValue ?? "",
  };
  const formErrorMessages = {
    name: formErrors.name?.message,
    category: formErrors.category?.message,
    interest: formErrors.interest?.message,
    totalValue: formErrors.totalValue?.message,
  };

  function handleFormChange(field: keyof AddDebtFormValues, value: string) {
    setValue(field, value, { shouldDirty: true });
    if (isSubmitted) {
      void trigger(field);
    }
  }

  const progress = useMemo(() => {
    const total = debts.reduce(
      (sum, debt) => sum + (Number(debt.total_value) || 0),
      0,
    );
    const paid = debts.reduce(
      (sum, debt) =>
        debt.is_paid ? sum + (Number(debt.total_value) || 0) : sum,
      0,
    );

    return {
      totalPaid: paid,
      totalRemaining: Math.max(0, total - paid),
      progressPercentage: total > 0 ? Math.min(100, (paid / total) * 100) : 0,
    };
  }, [debts]);

  const debtListItems = useMemo(
    () =>
      debts.map((debt) => ({
        id: debt.id,
        name: debt.name,
        category: debt.category,
        interest: debt.interest,
        totalValue: debt.total_value,
        isPaid: debt.is_paid,
      })),
    [debts],
  );

  const submitDebt = handleSubmit((data) => {
    createDebt.mutate(
      {
        name: data.name,
        category: data.category || null,
        interest: data.interest ? Number(data.interest) : null,
        total_value: Number(data.totalValue),
        is_paid: false,
      },
      {
        onSuccess: () => {
          resetForm();
          setIsAddDebtOpen(false);
        },
      },
    );
  });

  return (
    <SafeAreaView className="flex-1 bg-zinc-100 dark:bg-zinc-900 px-8 pb-2 pt-8">
      <StatusBar animated={true} barStyle="dark-content" />

      <View className="flex-row gap-2 w-full justify-center mt-2 mb-8">
        <Text className="text-2xl text-emerald-700 dark:text-emerald-600 italic font-bold">
          Quitt
        </Text>
        <View className="h-full w-[1px] bg-emerald-800 rotate-12" />
        <Text className="text-lg text-muted-foreground dark:text-white/70">
          Apenas uma <Text className="font-semibold">questão de tempo</Text>.
        </Text>
      </View>

      <ProgressHeader {...progress} />

      <UserDebtsList
        debts={debtListItems}
        isPending={isPending}
        error={error}
        onRetry={refetch}
        onDeleteDebt={(id) => deleteDebt.mutateAsync(id)}
        onUpdateDebt={(id, isPaid) =>
          updateDebt.mutateAsync({
            id,
            payload: { is_paid: isPaid },
          })
        }
      />

      <AddDebtButton onPress={() => setIsAddDebtOpen(true)} />

      <AddDebtBottomSheet
        open={isAddDebtOpen}
        onClose={() => setIsAddDebtOpen(false)}
      >
        <AddDebtForm
          values={formValues}
          errors={formErrorMessages}
          onChange={handleFormChange}
          onSubmit={submitDebt}
          onReset={resetForm}
          isPending={createDebt.isPending}
        />
      </AddDebtBottomSheet>

      <ErrorModal
        errorMessage={createDebt.error?.message}
        isPossibleTryAgain
        onTryAgain={submitDebt}
        open={Boolean(createDebt.error?.message)}
        onClose={() => createDebt.reset()}
      />
    </SafeAreaView>
  );
}

