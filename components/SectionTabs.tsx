import { twClsx } from "@/utils/twClsx";
import { Pressable, ScrollView, Text, View } from "react-native";

const SECTIONS = ["Servicii", "Specialiști", "Recenzii", "Produse", "Contact"];

type SectionTabsProps = {
  activeSection: string;
  onPress: (section: string) => void;
  className?: string;
};

export function SectionTabs({ activeSection, onPress, className }: SectionTabsProps) {
  return (
    <View
      className={twClsx("bg-white", className)}
      style={{
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 4,
      }}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 8, gap: 8, flexDirection: "row", alignItems: "center" }}
      >
        {SECTIONS.map((section) => {
          const isActive = activeSection === section;
          return (
            <Pressable
              key={section}
              onPress={() => onPress(section)}
              className={twClsx("rounded-full px-4 py-2", {
                "bg-blue-600": isActive,
              })}
            >
              <Text
                className={twClsx("font-sans-semibold text-sm text-blue-600", {
                  "text-white": isActive,
                })}
              >
                {section}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
