import { isWalkInDeskRole } from "@/lib/auth/roles";
import { useAuthUser, useFacilityId } from "@/lib/auth/store";
import { useCanCreate } from "@/features/permissions";

/**
 * Walk-in desk booking is for receptionists and nurses, and still needs the
 * Practice `appointment.create` permission the POST enforces — so a nurse
 * whose role has the Appointments create toggle off does not see it.
 */
export function useCanBookWalkIn(): boolean {
  const user = useAuthUser();
  const facilityId = useFacilityId();
  const canCreateAppointment = useCanCreate("appointment");
  return isWalkInDeskRole(user, facilityId) && canCreateAppointment;
}
