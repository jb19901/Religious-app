import React from 'react';
import { Image } from 'react-native';

// Original artwork (rendered from our own vector source in /art): gilded cross with layered roses, peonies and forget-me-nots.
export function CrossBouquet({ size = 220 }: { size?: number }) {
  return <Image source={require('../../assets/art/catholicHero.png')} style={{ width: size, height: size * 920 / 800 }} resizeMode="contain" />;
}
export function CatholicCorner({ size = 92 }: { size?: number }) {
  return <Image pointerEvents="none" source={require('../../assets/art/catholicCorner.png')} style={{ position: 'absolute', right: -6, top: -6, width: size, height: size, opacity: 0.95 }} />;
}
