import { useOwnReview } from "@/hooks/useOwnReview";
import { useReviews } from "@/hooks/useReviews";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { LeaveReviewModal } from "./LeaveReviewModal";
import { ReviewCard } from "./ReviewCard";
import { ReviewOptionsPanel } from "./ReviewOptionsPanel";
import { ReviewsSummary } from "./ReviewsSummary";

type ReviewsSectionProps = {
  pageId: string;
  pageName: string;
  score: number;
  total: number;
};

export function ReviewsSection({
  pageId,
  pageName,
  score,
  total,
}: ReviewsSectionProps) {
  const router = useRouter();
  const { data, isLoading } = useReviews(pageId, 3);
  const { ownReview, deleteReview } = useOwnReview(pageId);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [showOptionsPanel, setShowOptionsPanel] = useState(false);

  const handleStarSelect = (starScore: number) => {
    setShowReviewModal(false);
    router.push(
      `/leave-review/${pageId}?score=${starScore}&pageName=${encodeURIComponent(pageName)}` as never,
    );
  };

  const handleEdit = () => {
    setShowOptionsPanel(false);
    router.push(
      `/leave-review/${pageId}?score=${ownReview?.score ?? 0}&pageName=${encodeURIComponent(pageName)}` as never,
    );
  };

  const handleDelete = () => {
    setShowOptionsPanel(false);
    deleteReview();
  };

  return (
    <View className="pt-4 pb-20">
      <ReviewsSummary score={score} total={total} />

      {isLoading ? (
        <ActivityIndicator className="my-6" />
      ) : (
        <View className="flex flex-col gap-4 px-4">
          {
            ownReview && <ReviewCard
              review={{
                _id: "own",
                isAnonymous: false,
                user: { firstname: "Theodor", lastname: "Dumitrache" },
                feedback: { score: ownReview.score, review: ownReview.review },
              }}
              headerLabel="Recenzia ta"
              onMenuPress={() => setShowOptionsPanel(true)}
            />
          }
          {data?.data.map((review) => (
            <ReviewCard key={review._id} review={review} />
          ))}
        </View>
      )}

      <View className="flex items-center justify-center flex-col gap-6">
        {data?.next && (
          <Pressable
            onPress={() => router.push(`/reviews/${pageId}` as never)}
            className="mt-8 items-center rounded-full bg-blue-100 py-3 px-6 shadow-drop"
          >
            <Text className="font-sans-semibold text-sm text-blue-600">
              Vezi mai multe recenzii
            </Text>
          </Pressable>
        )}

        {!ownReview && (
          <Pressable
            onPress={() => setShowReviewModal(true)}
            className="items-center"
          >
            <Text className="font-sans-semibold text-sm text-blue-600">
              Adaugă recenzie
            </Text>
          </Pressable>
        )}
      </View>

      <LeaveReviewModal
        visible={showReviewModal}
        pageName={pageName}
        onSelectStar={handleStarSelect}
        onClose={() => setShowReviewModal(false)}
      />

      <ReviewOptionsPanel
        visible={showOptionsPanel}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onClose={() => setShowOptionsPanel(false)}
      />
    </View>
  );
}
