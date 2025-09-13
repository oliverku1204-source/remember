import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import TopBar from '../ui/TopBar';
import { AppState, Library } from '../types';
import { saveState } from '../storage';

export default function Libraries({ state, setState, goBack, goItems }: { state: AppState; setState: (s: AppState) => void; goBack: () => void; goItems: (libId: string) => void }) {
  const [edit, setEdit] = useState(false);
  const [newName, setNewName] = useState('題庫');

  return (
    <View style={{ flex: 1 }}>
      <TopBar title={'題庫'} onLeft={goBack} onRight={() => setEdit(!edit)} />
      <FlatList
        data={state.libraries}
        keyExtractor={(x) => x.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              const ns = { ...state, selectedLibId: item.id };
              setState(ns);
              saveState(ns);
              goItems(item.id);
            }}
            style={s.row}
          >
            <View style={[s.dot, item.id === state.selectedLibId && s.dotOn]} />
            <Text style={s.name}>{item.name}</Text>
            {edit && (
              <TouchableOpacity
                onPress={() => {
                  const ns = { ...state, libraries: state.libraries.filter((l) => l.id !== item.id) };
                  setState(ns);
                  saveState(ns);
                }}
                style={s.del}
              >
                <Text>刪除</Text>
              </TouchableOpacity>
            )}
          </TouchableOpacity>
        )}
      />
      {edit && (
        <View style={s.editBar}>
          <TextInput value={newName} onChangeText={setNewName} style={s.input} />
          <TouchableOpacity
            style={s.add}
            onPress={() => {
              const id = Math.random().toString(36).slice(2);
              const ns = { ...state, libraries: [...state.libraries, { id, name: newName, items: [] } as Library] };
              setState(ns);
              saveState(ns);
            }}
          >
            <Text>新增題庫</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1, borderColor: '#eee' },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#cfc' },
  dotOn: { backgroundColor: '#0f0' },
  name: { marginLeft: 8, fontSize: 16, flex: 1 },
  del: { padding: 8, backgroundColor: '#ffd1d1', borderRadius: 8 },
  editBar: { flexDirection: 'row', padding: 12, gap: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, paddingHorizontal: 8, flex: 1 },
  add: { backgroundColor: '#d6f5ff', padding: 12, borderRadius: 8 },
});
