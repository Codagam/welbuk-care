import { useFacilityId } from "@/lib/auth/store";
import { usePermissions } from "@/features/permissions";

const WALK_IN_PERMISSION = "appointment.create";

/**
 * Walk-in booking is open to any login whose role holds the Practice
 * `appointment.create` permission at the active facility — receptionist,
 * nurse, doctor or admin alike. The POST enforces the same key, so the
 * button and the server cannot disagree. Turn it off per role in Practice's
 * Permissions tab.
 */
export function useWalkInAccess(): { canBook: boolean; isResolved: boolean } {
  const facilityId = useFacilityId();
  const { permissions, isResolved } = usePermissions(facilityId);
  return {
    canBook: isResolved && permissions.includes(WALK_IN_PERMISSION),
    isResolved,
  };
}

/** True once permissions are known and include `appointment.create`. */
export function useCanBookWalkIn(): boolean {
  return useWalkInAccess().canBook;
}
