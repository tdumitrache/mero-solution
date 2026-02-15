import { View, Text, Pressable, Modal } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const STAR_LABELS = ["Oribil", "Slab", "Bine", "Foarte bine", "Excelent"];

type LeaveReviewModalProps = {
  visible: boolean;
  pageName: string;
  onSelectStar: (score: number) => void;
  onClose: () => void;
};

export function LeaveReviewModal({
  visible,
  pageName,
  onSelectStar,
  onClose,
}: LeaveReviewModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable className="flex-1 bg-black/40" onPress={onClose} />
      <View className="rounded-t-3xl bg-white px-6 pb-10 pt-6">
        <Text className="font-sans-bold text-lg text-gray-900">
          Evaluează serviciile oferite de{"\n"}Robert de la {pageName}
        </Text>
        <Text className="font-sans mt-2 text-sm text-blue-600">
          Click pe o stea pentru a evalua
        </Text>
        <View className="mt-6 flex-row justify-between">
          {STAR_LABELS.map((label, i) => (
            <Pressable
              key={label}
              onPress={() => onSelectStar(i + 1)}
              className="items-center"
            >
              <Ionicons name="star-outline" size={36} color="#D1D5DB" />
              <Text className="font-sans mt-1 text-xs text-gray-500">{label}</Text>
            </Pressable>
          ))}
        </View>
        <Pressable onPress={onClose} className="mt-8 items-center py-2">
          <Text className="font-sans-semibold text-sm text-blue-600">
            Mai târziu
          </Text>
        </Pressable>
      </View>
    </Modal>
  );
}
