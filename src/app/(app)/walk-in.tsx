import { Redirect, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";

import { ActivityIndicator, View } from "react-native";

import { Screen, TopBar } from "@/ui";
import { WalkInBookingPanel, useWalkInAccess } from "@/features/walk-in";

/**
 * Walk-in booking for any login holding `appointment.create` — opened from the
 * Queue header button. Waits for permissions before deciding, so a slow
 * permissions load never bounces a permitted user back to the queue.
 */
export default function WalkInScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { canBook, isResolved } = useWalkInAccess();

  if (!isResolved) {
    return (
      <Screen bgClassName="bg-white">
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator color="#FD006A" />
        </View>
      </Screen>
    );
  }
  if (!canBook) return <Redirect href="/queue" />;

  return (
    <Screen bgClassName="bg-white">
      <TopBar
        title={t("walkIn.title")}
        subtitle={t("walkIn.subtitle")}
        variant="brand"
        backLabel="Back"
      />
      <WalkInBookingPanel
        showTitle={false}
        onBooked={() =>
          router.canGoBack() ? router.back() : router.replace("/queue")
        }
      />
    </Screen>
  );
}
