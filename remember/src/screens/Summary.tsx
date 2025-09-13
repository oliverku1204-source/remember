import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import TopBar from '../ui/TopBar';
import { AppState } from '../types';
import { saveState } from '../storage';

export default function Summary({ state, setState, goHome }: { state: AppState; setState: (s:AppState)=>void; goHome:()=>void }) {
  return (
    <View style={{ flex: 1 }}>
      <TopBar title={`${state.mega.correct}/100`} onLeft={goHome} />
      <FlatList
        data={state.mega.wrongs}
        keyExtractor={(_, i) => i + ''}
        renderItem={({ item }) => (
          <TouchableOpacity style={s.row} onLongPress={goHome}>
            <Text>{`${item.index} — ${item.lib} — ${item.item}`}</Text>
            <Text style={{ fontWeight: '700' }}>{`  Q:${item.q}  A:${item.a}`}</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity
        style={s.end}
        onPress={() => {
          const ns = { ...state, settings: { ...state.settings, megaExam: false }, mega: { active: false, index: 0, correct: 0, wrongs: [] } };
          setState(ns);
          saveState(ns);
          goHome();
        }}
      >
        <Text style={{ fontWeight: '800' }}>結束</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  row: { padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  end: { margin: 12, backgroundColor: '#ffd1d1', height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
