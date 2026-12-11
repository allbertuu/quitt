import { Picker } from "@/presentation/components/ui/picker";
import { TextInput } from "@/presentation/components/ui/text-input";
import { Button, Column, Row } from "@expo/ui";
import { ErrorModal } from "./ui/error-modal";

export interface AddDebtFormValues {
  name: string;
  category: string;
  interest: string;
  totalValue: string;
}

interface AddDebtFormProps {
  values: AddDebtFormValues;
  errors: Partial<Record<keyof AddDebtFormValues, string>>;
  onChange: (field: keyof AddDebtFormValues, value: string) => void;
  onSubmit: () => void;
  onReset: () => void;
  isPending: boolean;
  errorMessage?: string;
  onDismissError: () => void;
}

export function AddDebtForm({
  values,
  errors,
  onChange,
  onSubmit,
  onReset,
  isPending,
  errorMessage,
  onDismissError,
}: AddDebtFormProps) {
  const CATEGORIES = [
    { label: "Cartão de Crédito", value: "Cartão de Crédito" },
    { label: "Cheque especial", value: "Cheque especial" },
    { label: "Empréstimo", value: "Empréstimo" },
    { label: "Outros", value: "Outros" },
  ];

  return (
    <>
      <Column spacing={4}>
        <TextInput
          label="Nome da dívida"
          placeholder="Ex.: Cartão Nubank"
          onChangeText={(value) => onChange("name", value)}
          value={values.name}
          errorMessage={errors.name}
        />

        <Picker
          options={CATEGORIES}
          selectedValue={values.category || ""}
          onValueChange={(value) => onChange("category", String(value))}
          label="Categoria da dívida"
          errorMessage={errors.category}
        />

        <TextInput
          label="Taxa de juros mensal (se houver)"
          placeholder="Ex.: 17.5"
          keyboardType="number-pad"
          onChangeText={(value) => onChange("interest", value)}
          value={values.interest}
          errorMessage={errors.interest}
          helperText="Troque a vírgula por ponto. Ex.: 17,5% -> 17.5"
        />

        <TextInput
          label="Valor total da dívida"
          placeholder="Ex.: 100.50"
          keyboardType="number-pad"
          onChangeText={(value) => onChange("totalValue", value)}
          value={values.totalValue}
          errorMessage={errors.totalValue}
          helperText="Separe os centavos por ponto. Ex.: 100,50 -> 100.50"
        />

        <Row spacing={8}>
          <Button label="Limpar" variant="outlined" onPress={onReset} />

          <Button
            label="Enviar"
            onPress={onSubmit}
            disabled={isPending}
          />
        </Row>
      </Column>

      <ErrorModal
        errorMessage={errorMessage}
        isPossibleTryAgain
        onTryAgain={onSubmit}
        open={Boolean(errorMessage)}
        onClose={onDismissError}
      />
    </>
  );
}
