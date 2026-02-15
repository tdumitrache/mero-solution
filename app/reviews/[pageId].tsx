import { ReviewCard } from "@/components/ReviewCard";
import { ReviewOptionsPanel } from "@/components/ReviewOptionsPanel";
import { useAllReviews } from "@/hooks/useAllReviews";
import { useOwnReview } from "@/hooks/useOwnReview";
import { useProfile } from "@/hooks/useProfile";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";

export default function ReviewsListScreen() {
  const { pageId } = useLocalSearchParams<{ pageId: string }>();
  const router = useRouter();
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useAllReviews(pageId!);
  const { ownReview, deleteReview } = useOwnReview(pageId);
  const [showOptionsPanel, setShowOptionsPanel] = useState(false);

  const { data: profile } = useProfile("one-barbershop");

  const reviews = data?.pages.flatMap((p) => p.data) ?? [];

  const handleEdit = () => {
    setShowOptionsPanel(false);
    router.push(
      `/leave-review/${pageId}?score=${ownReview?.score ?? 0}&pageName=${encodeURIComponent(profile?.name ?? "One Barbershop")}` as never,
    );
  };

  const handleDelete = () => {
    setShowOptionsPanel(false);
    deleteReview();
  };

  return (
    <View className="flex-1 bg-[#F5F6F8]">
      <View className="flex-row items-center bg-white px-4 pb-3 pt-16 shadow-drop">
        <Pressable onPress={() => router.back()} className="mr-3">
          <Ionicons name="arrow-back" size={24} color="#111827" />
        </Pressable>
        <Text className="font-sans-semibold flex-1 text-center text-base text-gray-900">
          {profile?.name ?? "One barbershop"}
        </Text>
        <View className="w-8" />
      </View>

      {isLoading ? (
        <ActivityIndicator className="mt-8" size="large" />
      ) : (
        <FlatList
          data={reviews}
          keyExtractor={(item) => item._id}
          contentContainerClassName="px-4 py-4 gap-4"
          ListHeaderComponent={
            <>
              <Text className="font-sans mb-2 text-sm text-gray-500">
                {profile?.feedback.total ?? 0} evaluări
              </Text>
              {ownReview && (
                <ReviewCard
                  review={{
                    _id: "own",
                    isAnonymous: false,
                    user: { firstname: "George", lastname: "D." },
                    feedback: { score: ownReview.score, review: ownReview.review },
                  }}
                  headerLabel="Recenzia ta"
                  onMenuPress={() => setShowOptionsPanel(true)}
                />
              )}
            </>
          }
          renderItem={({ item }) => <ReviewCard review={item} />}
          onEndReached={() => {
            if (hasNextPage) fetchNextPage();
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? (
              <ActivityIndicator className="my-4" />
            ) : null
          }
        />
      )}

      <ReviewOptionsPanel
        visible={showOptionsPanel}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onClose={() => setShowOptionsPanel(false)}
      />
    </View>
  );
}
