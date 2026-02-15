import { View, Text, Pressable, Modal } from "react-native";

type ReviewOptionsPanelProps = {
  visible: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
};

export function ReviewOptionsPanel({
  visible,
  onEdit,
  onDelete,
  onClose,
}: ReviewOptionsPanelProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable className="flex-1 bg-black/40" onPress={onClose} />
      <View className="rounded-t-3xl bg-white px-6 pb-10 pt-6">
        <Pressable
          onPress={onEdit}
          className="items-center border-b border-gray-100 py-4"
        >
          <Text className="font-sans-semibold text-base text-blue-600">
            Modifică recenzie
          </Text>
        </Pressable>
        <Pressable
          onPress={onDelete}
          className="items-center border-b border-gray-100 py-4"
        >
          <Text className="font-sans-semibold text-base text-red-500">
            Șterge recenzie
          </Text>
        </Pressable>
        <Pressable onPress={onClose} className="mt-2 items-center py-4">
          <Text className="font-sans-bold text-base text-gray-900">Anulează</Text>
        </Pressable>
      </View>
    </Modal>
  );
}
