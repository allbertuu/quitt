import { fireEvent, render } from "@testing-library/react-native";
import { UserDebtsList } from "@/presentation/components/user-debts-list";

describe("<UserDebtsList />", () => {
  test("retries loading through the callback prop", async () => {
    const onRetry = jest.fn();

    const { getByText } = await render(
      <UserDebtsList
        debts={[]}
        isPending={false}
        error="Falha ao carregar dívidas"
        onRetry={onRetry}
        onDeleteDebt={async () => {}}
        onUpdateDebt={async () => {}}
      />,
    );

    fireEvent.press(getByText("Tentar novamente"));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
