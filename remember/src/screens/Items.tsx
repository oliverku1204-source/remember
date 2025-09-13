import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import TopBar from '../ui/TopBar';
import { AppState, Item } from '../types';
import { fetchSheet } from '../sheets';
import { saveState } from '../storage';

export default function Items({ state, setState, libId, goBack }: { state: AppState; setState: (s: AppState) => void; libId: string; goBack: () => void }) {
  const lib = state.libraries.find((l) => l.id === libId)!;
  const [edit, setEdit] = useState(false);
  const [url, setUrl] = useState('');

  async function addItem() {
    const id = Math.random().toString(36).slice(2);
    const { name, qa } = await fetchSheet(url);
    const item: Item = { id, sheetUrl: url, name, enableIntruder: false, revealMode: false, lastUpdated: Date.now(), qa };
    const ns = { ...state, libraries: state.libraries.map((l) => (l.id === libId ? { ...l, items: [...l.items, item] } : l)) };
    setState(ns);
    await saveState(ns);
  }

  return (
    <View style={{ flex: 1 }}>
      <TopBar title={lib.name} onLeft={goBack} onRight={() => setEdit(!edit)} />
      <FlatList
        data={lib.items}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              const ns = { ...state, selectedItemId: item.id };
              setState(ns);
              saveState(ns);
            }}
            style={s.row}
          >
            <Text style={s.name}>{item.name}</Text>
            {edit && (
              <TouchableOpacity
                onPress={() => {
                  const ns = {
                    ...state,
                    libraries: state.libraries.map((l) =>
                      l.id === libId ? { ...l, items: l.items.filter((it) => it.id !== item.id) } : l
                    ),
                  };
                  setState(ns);
                  saveState(ns);
                }}
                style={[s.btn, { backgroundColor: '#ffd1d1' }]}
              >
                <Text>刪除</Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        )}
      />
      {edit && (
        <View style={s.editBar}>
          <TextInput value={url} onChangeText={setUrl} style={s.input} placeholder="貼上 Google 試算表網址" />
          <TouchableOpacity style={s.add} onPress={addItem}>
            <Text>新增項目</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  name: { fontSize: 16, flex: 1 },
  btn: { backgroundColor: '#d6f5ff', padding: 8, borderRadius: 8 },
  editBar: { flexDirection: 'row', padding: 12, gap: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 8, flex: 1 },
  add: { backgroundColor: '#c8ffd6', padding: 12, borderRadius: 8 },
});
