import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type Props = {
  text: string;
  selected?: boolean;
  correct?: boolean;
  wrong?: boolean;
  onDouble: () => void;
  onLong?: () => void;
  showAnswer: string;
  expanded?: boolean; // 50% 後放大
};

export default function OptionBar({
  text,
  selected,
  correct,
  wrong,
  onDouble,
  onLong,
  showAnswer,
  expanded,
}: Props) {
  const [lastTap, setLastTap] = useState<number>(0);

  function handlePress() {
    const now = Date.now();
    if (now - lastTap < 250) onDouble();
    setLastTap(now);
  }

  const bg = selected ? (correct ? '#4cd964' : '#ff3b30') : '#8dd3ff';

  return (
    <TouchableOpacity onPress={handlePress} onLongPress={onLong} activeOpacity={0.8}>
      <View style={[s.wrap, expanded && s.expanded]}>
        {/* 左側黃色覆蓋條 */}
        <View style={[s.answer, (correct || wrong || selected) ? s.answerVisible : null]}>
          <Text style={s.answerText}>{showAnswer}</Text>
        </View>
        <View style={[s.btn, { backgroundColor: bg }]}>
          <Text numberOfLines={1} style={s.text}>{text}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  wrap: { height: 56, marginVertical: 6 },
  expanded: { height: 56, marginVertical: 6 },
  btn: { flex: 1, borderRadius: 14, justifyContent: 'center', paddingHorizontal: 16 },
  text: { textAlign: 'center', fontSize: 18, fontWeight: '600' },
  answer: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '35%',
    backgroundColor: '#ffd84d',
    borderTopLeftRadius: 14,
    borderBottomLeftRadius: 14,
    opacity: 0,
  },
  answerVisible: { opacity: 1, justifyContent: 'center', paddingLeft: 8 },
  answerText: { fontWeight: '700' },
});
