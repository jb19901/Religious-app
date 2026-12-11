import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, AccessibilityInfo, Platform } from 'react-native';

/**
 * A subtle book-page turn when the page changes (Jack, 11 Dec 2026).
 * The new page swings in from its spine, like turning a page forward or back.
 * Skipped when the phone's "Reduce motion" setting is on.
 */
export function PageTurn({ page, children }: { page: number; children: React.ReactNode }) {
  const p = useRef(new Animated.Value(1)).current;
  const prev = useRef(page);
  const [dir, setDir] = useState<1 | -1>(1);
  const [reduce, setReduce] = useState(false);
  useEffect(() => { AccessibilityInfo.isReduceMotionEnabled().then(setReduce).catch(() => {}); }, []);
  useEffect(() => {
    if (page === prev.current) return;
    setDir(page > prev.current ? 1 : -1);
    prev.current = page;
    if (reduce) return;
    p.setValue(0);
    Animated.timing(p, { toValue: 1, duration: 380, easing: Easing.out(Easing.cubic), useNativeDriver: Platform.OS !== 'web' }).start();
  }, [page]);
  const angle = p.interpolate({ inputRange: [0, 1], outputRange: [`${dir * -28}deg`, '0deg'] });
  const shift = p.interpolate({ inputRange: [0, 1], outputRange: [dir * 24, 0] });
  const opacity = p.interpolate({ inputRange: [0, 0.6, 1], outputRange: [0.15, 0.9, 1] });
  return (
    <Animated.View style={{
      opacity,
      // Hinge on the left edge when going forward, the right edge when going back.
      transformOrigin: dir === 1 ? 'left center' : 'right center',
      transform: [{ perspective: 1400 }, { rotateY: angle }, { translateX: shift }],
    }}>
      {children}
    </Animated.View>
  );
}
