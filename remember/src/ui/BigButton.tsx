import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';

type Props = { label: string; color: 'green' | 'red' | 'blue'; onPress?: () => void; disabled?: boolean; style?: ViewStyle };

export default function BigButton({ label, color, onPress, disabled, style }: Props) {
  const bg = color === 'green' ? '#c9ffd6' : color === 'red' ? '#ffd1d1' : '#d6e9ff';
  const textColor = color === 'green' ? '#11a611' : color === 'red' ? '#e33' : '#1976d2';

  return (
    <TouchableOpacity disabled={disabled} onPress={onPress} style={[s.btn, { backgroundColor: bg, opacity: disabled ? 0.5 : 1 }, style]}>
      <Text style={[s.text, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  btn: { height: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center', flex: 1, margin: 6 },
  text: { fontSize: 18, fontWeight: '800' },
});
