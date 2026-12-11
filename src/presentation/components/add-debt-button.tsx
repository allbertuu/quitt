import { addIcon } from "@/presentation/components/icons";
import { Host, Icon } from "@expo/ui";
import { Pressable, View } from "react-native";

export function AddDebtButton({ onPress }: { onPress: () => void }) {
  return (
    <View className="absolute bottom-safe-or-20 right-safe-or-3">
      <Pressable
        onPress={onPress}
        className="p-4 bg-emerald-600 dark:bg-emerald-700 rounded-full"
      >
        <Host matchContents>
          <Icon name={addIcon} color={"#FFF"} />
        </Host>
      </Pressable>
    </View>
  );
}
