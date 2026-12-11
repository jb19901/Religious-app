import React from 'react';
import { Image } from 'react-native';

// Original artwork (rendered from our own vector source in /art): gilded mihrab framing a tree of tulips, carnations and pomegranates.
export function MihrabTree({ size = 220 }: { size?: number }) {
  return <Image source={require('../../assets/art/muslimHero.png')} style={{ width: size, height: size * 1040 / 760 }} resizeMode="contain" />;
}
export function MuslimCorner({ size = 80 }: { size?: number }) {
  return <Image pointerEvents="none" source={require('../../assets/art/muslimCorner.png')} style={{ position: 'absolute', right: 2, top: -4, width: size, height: size * 855 / 680 }} />;
}
