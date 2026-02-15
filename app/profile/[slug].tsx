import { AppointmentsSection } from "@/components/AppointmentsSection";
import { FixedHeader } from "@/components/FixedHeader";
import { ImageGallery } from "@/components/ImageGallery";
import { ProfileHeader } from "@/components/ProfileHeader";
import { ReviewsSection } from "@/components/ReviewsSection";
import { SectionTabs } from "@/components/SectionTabs";
import { useFavorite } from "@/hooks/useFavorite";
import { useProfile } from "@/hooks/useProfile";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  Text,
  View,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";

const SECTION_NAMES = [
  "Servicii",
  "Specialiști",
  "Recenzii",
  "Produse",
  "Contact",
];

const STICKY_INDEX = 3;
const IMAGE_GALLERY_HEIGHT = 256;

export default function ProfileScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const { data: profile, isLoading, error } = useProfile(slug!);
  const { isFavorite, toggleFavorite } = useFavorite(profile?._id);

  const scrollViewRef = useRef<ScrollView>(null);
  const sectionOffsets = useRef<Record<string, number>>({});
  const manualScrollTimeoutRef = useRef<ReturnType<typeof setTimeout>>(null);
  const isManualScrollRef = useRef(false);
  const [activeSection, setActiveSection] = useState(SECTION_NAMES[0]);
  const [showFixedHeader, setShowFixedHeader] = useState(false);

  const captureLayout = (section: string) => (e: LayoutChangeEvent) => {
    sectionOffsets.current[section] = e.nativeEvent.layout.y;
  };

  const scrollToSection = (section: string) => {
    setActiveSection(section);
    isManualScrollRef.current = true;

    if (manualScrollTimeoutRef.current) {
      clearTimeout(manualScrollTimeoutRef.current);
    }

    manualScrollTimeoutRef.current = setTimeout(() => {
      isManualScrollRef.current = false;
    }, 500);

    const offset = sectionOffsets.current[section];
    if (offset !== undefined) {
      scrollViewRef.current?.scrollTo({ y: offset - 48, animated: true });
    }
  };

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y;
    setShowFixedHeader(y > IMAGE_GALLERY_HEIGHT);

    if (isManualScrollRef.current) return;

    const offsetY = y + 60;
    let current = SECTION_NAMES[0];
    for (const name of SECTION_NAMES) {
      const offset = sectionOffsets.current[name];
      if (offset !== undefined && offsetY >= offset) {
        current = name;
      }
    }
    setActiveSection(current);
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error || !profile) {
    return (
      <View className="flex-1 items-center justify-center bg-white px-4">
        <Text className="font-sans text-center text-base text-red-500">
          Nu s-a putut încărca profilul.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-white">
      <FixedHeader
        title={profile.name}
        visible={showFixedHeader}
        isFavorite={isFavorite}
        onBack={() => router.back()}
        onToggleFavorite={toggleFavorite}
        slug={profile.slug}
        activeSection={activeSection}
        onPress={scrollToSection}
      />

      <ScrollView
        ref={scrollViewRef}
        stickyHeaderIndices={[STICKY_INDEX]}
        scrollEventThrottle={16}
        onScroll={handleScroll}
      >
        <ImageGallery
          images={profile.images}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onBack={() => router.back()}
          slug={profile.slug}
        />

        <ProfileHeader
          profile={profile}
          onRatingPress={() => scrollToSection("Recenzii")}
        />

        <AppointmentsSection />

        <SectionTabs
          activeSection={activeSection}
          onPress={scrollToSection}
        />

        <View onLayout={captureLayout("Recenzii")}>
          <ReviewsSection
            pageId={profile._id}
            pageName={profile.name}
            score={profile.feedback.score}
            total={profile.feedback.total}
          />
        </View>

      </ScrollView>
    </View>
  );
}
