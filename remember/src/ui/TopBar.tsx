import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

type Props = { title: string; onLeft?: () => void; onRight?: () => void };

export default function TopBar({ title, onLeft, onRight }: Props) {
  return (
    <View style={s.bar}>
      <TouchableOpacity onPress={onLeft} style={s.btn} accessibilityLabel="題庫">
        <Text style={s.hamb}>≡</Text>
      </TouchableOpacity>
      <Text style={s.title}>{title}</Text>
      <TouchableOpacity onPress={onRight} style={s.btn} accessibilityLabel="設定">
        <Text style={s.gear}>⚙️</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  bar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  btn: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center' },
  title: { color: '#ffffff', fontSize: 20, fontWeight: '600' },
  hamb: { fontSize: 24, color: '#fff' },
  gear: { fontSize: 22 },
});
