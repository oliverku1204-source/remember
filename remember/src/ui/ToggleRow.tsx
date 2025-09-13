import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

type Props = { label: string; value: boolean; onToggle: () => void };

export default function ToggleRow({ label, value, onToggle }: Props) {
  return (
    <TouchableOpacity
      onPress={onToggle}
      style={[s.row, { backgroundColor: value ? '#4cd964' : '#ff3b30' }]}
    >
      <Text style={s.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  row: {
    height: 48,
    borderRadius: 12,
    marginVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: { color: '#fff', fontWeight: '700' },
});
