import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import Home from './src/screens/Home';
import Libraries from './src/screens/Libraries';
import Items from './src/screens/Items';
import Summary from './src/screens/Summary';
import { AppState, Library } from './src/types';
import { loadState, saveState } from './src/storage';

function defaultState(): AppState {
  const demo: Library = {
    id: 'demo',
    name: '示範題庫',
    items: [
      {
        id: 'demo1',
        sheetUrl: 'demo',
        name: '示範項目',
        enableIntruder: false,
        revealMode: false,
        lastUpdated: Date.now(),
        qa: [
          { q: 'A', aName: '1', aText: 'A1', col: 1, row: 1 },
          { q: 'B', aName: '1', aText: 'B1', col: 2, row: 1 },
          { q: 'C', aName: '1', aText: 'C1', col: 3, row: 1 },
          { q: 'D', aName: '1', aText: 'D1', col: 4, row: 1 },
        ],
      },
    ],
  };
  return {
    libraries: [demo],
    selectedLibId: 'demo',
    selectedItemId: 'demo1',
    settings: {
      sfx: true,
      allow50: true,
      timerMode: false,
      reverseMode: false,
      megaExam: false,
      enableIntruderPool: false,
    },
    mega: { active: false, index: 0, correct: 0, wrongs: [] },
  };
}

export default function App() {
  const [state, setState] = useState<AppState | undefined>();
  const [route, setRoute] = useState<'home' | 'libs' | 'items' | 'summary'>('home');
  const [currentLibId, setCurrentLibId] = useState<string | undefined>();

  useEffect(() => {
    (async () => {
      const s = await loadState();
      if (s) setState(s);
      else {
        const d = defaultState();
        setState(d);
        await saveState(d);
      }
    })();
  }, []);

  if (!state)
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );

  if (route === 'libs')
    return (
      <Libraries
        state={state}
        setState={setState}
        goBack={() => setRoute('home')}
        goItems={(libId) => {
          setCurrentLibId(libId);
          setRoute('items');
        }}
      />
    );

  if (route === 'items' && currentLibId)
    return <Items state={state} setState={setState} libId={currentLibId} goBack={() => setRoute('libs')} />;

  if (route === 'summary') return <Summary state={state} setState={setState} goHome={() => setRoute('home')} />;

  return <Home state={state} setStat
