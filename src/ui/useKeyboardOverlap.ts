import { useEffect, useRef, useState } from "react";
import { Keyboard, Platform, type View } from "react-native";

/**
 * Android: how many px of `ref`'s view the soft keyboard covers, measured in
 * window coordinates. Apply it as `paddingBottom` on that view so a ScrollView
 * inside shrinks above the keyboard.
 *
 * Why not KeyboardAvoidingView: the app is edge-to-edge (the window no longer
 * resizes), and KAV measures its frame relative to its parent, so inside
 * AppModal's safe-area wrapper / under a TopBar it undershoots by the
 * status/nav bar insets and the last fields stay hidden.
 *
 * iOS returns 0 — use `automaticallyAdjustKeyboardInsets` on the ScrollView.
 */
export function useKeyboardOverlap() {
  const ref = useRef<View>(null);
  const [overlap, setOverlap] = useState(0);

  useEffect(() => {
    if (Platform.OS !== "android") return;
    const show = Keyboard.addListener("keyboardDidShow", (e) => {
      const keyboardTop = e.endCoordinates.screenY;
      ref.current?.measureInWindow((_x, y, _w, h) => {
        // paddingBottom is inside the view, so its outer frame is unaffected.
        setOverlap(Math.max(0, Math.round(y + h - keyboardTop)));
      });
    });
    const hide = Keyboard.addListener("keyboardDidHide", () => setOverlap(0));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return { ref, overlap };
}
