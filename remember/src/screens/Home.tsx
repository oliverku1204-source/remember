import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import TopBar from '../ui/TopBar';
import OptionBar from '../ui/OptionBar';
import BigButton from '../ui/BigButton';
import ToggleRow from '../ui/ToggleRow';
import { AppState, Item, Library } from '../types';
import { blueGradient, redGradient } from '../gradient';
import { saveState } from '../storage';
import { Audio } from 'expo-av';
import { prepareQuestionFromItems, PreparedQuestion, toWrongNote } from '../quiz';

const useSound = () => {
  const ok = useRef<Audio.Sound | null>(null);
  const bad = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    (async () => {
      ok.current = new Audio.Sound();
      await ok.current.loadAsync(require('../../assets/correct.wav'));
      bad.current = new Audio.Sound();
      await bad.current.loadAsync(require('../../assets/wrong.wav'));
    })();
    return () => {
      ok.current?.unloadAsync();
      bad.current?.unloadAsync();
    };
  }, []);

  return {
    playOk: async () => await ok.current?.replayAsync(),
    playBad: async () => await bad.current?.replayAsync(),
  };
};

type Props = {
  state: AppState;
  setState: (u: AppState) => void;
  goLibraries: () => void;
  goSummary: () => void;
};

export default function Home({ state, setState, goLibraries, goSummary }: Props) {
  const { playOk, playBad } = useSound();
  const [showSettings, setShowSettings] = useState(false);
  const [question, setQuestion] = useState<PreparedQuestion | undefined>();
  const [selected, setSelected] = useState<string | undefined>();
  const [fiftyUsed, setFiftyUsed] = useState(false);
  const [reducedKeys, setReducedKeys] = useState<string[]>([]);
  const [timer, setTimer] = useState(10);

  const currentLib: Library | undefined =
    state.libraries.find((l) => l.id === state.selectedLibId) || state.libraries[0];

  const currentItems: Item[] = useMemo(() => {
    if (!currentLib) return [];
    let items = currentLib.items;
    return items.filter((i) => i.qa.length > 0);
  }, [state]);

  function next() {
    setSelected(undefined);
    setFiftyUsed(false);
    setReducedKeys([]);
    const q = prepareQuestionFromItems(currentItems);
    setQuestion(q);
  }

  useEffect(() => {
    next();
  }, [state.selectedLibId, state.selectedItemId, state.settings.megaExam]);

  const grad = state.settings.timerMode || state.settings.megaExam ? redGradient : blueGradient;
  const inAnswer = selected !== undefined;
  const can50 = state.settings.allow50 && !state.settings.megaExam && question?.mode === 'normal';

  async function onPick(key: string) {
    if (!question || inAnswer) return;
    setSelected(key);
    const correct = key === question.correctKey;
    if (state.settings.sfx) {
      correct ? await playOk() : await playBad();
    }
  }

  function handleFifty() {
    if (!can50 || !question) return;
    if (fiftyUsed) return;
    const wrongs = question.options.filter((o) => o.key !== question.correctKey).map((o) => o.key);
    const toRemove = wrongs.sort(() => Math.random() - 0.5).slice(0, 2);
    setReducedKeys(toRemove);
    setFiftyUsed(true);
  }

  function handleGiveUp() {
    if (!question) return;
    setSelected('giveup');
  }

  const leftLabel = inAnswer
    ? selected === question?.correctKey
      ? '答對了'
      : '答錯了'
    : '50%';
  const leftDisabled = inAnswer || !can50;
  const rightLabel = inAnswer ? 'Next' : 'Give up';

  return (
    <LinearGradient colors={grad} style={{ flex: 1 }}>
      <TopBar
        title={question ? question.qText : ''}
        onLeft={goLibraries}
        onRight={() => setShowSettings(!showSettings)}
      />

      {showSettings ? (
        <View style={s.pad}>
          <ToggleRow
            label="成敗音效"
