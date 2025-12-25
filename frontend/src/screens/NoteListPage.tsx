import NetInfo from '@react-native-community/netinfo';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { View,Text, FlatList, TextInput, TouchableOpacity,} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import type { RootStackParamList } from '../component/AppNavigator';
import { fetchAllNotes, syncNotes } from '../store/noteThunks';
import { AppDispatch, RootState } from '../store';
import { makeSelectFilteredNotes } from '../storage/seacrhSelector';
import type { Note } from '../core/Note';
import styles from '../styles/NoteListStyles';
import NoteCard from '../component/NoteCard';
import { toggleBookmark } from '../store/noteSlice';

const NoteListPage = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const dispatch = useDispatch<AppDispatch>();

  const { loading, error } = useSelector((state: RootState) => state.notes);
  //const syncStatus = useSelector((state: RootState) => state.notes.syncStatus);

  // search state
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  //actiive List for notes
  const [activeTab, setActiveTab] = useState<'all' | 'office' | 'home'>('all');

  //  debounce search input
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  //  filtered notes from selector
  const filteredNotes = useSelector(makeSelectFilteredNotes(debouncedSearch));

  //using React.memo filter notes a/cto tabs
  const filteredByTab = useMemo(() => {
    const visibleNotes = filteredNotes.filter(note => !note.deleted);
    if (activeTab === 'all') return visibleNotes;
    return visibleNotes.filter(note => note.category === activeTab);
  }, [filteredNotes, activeTab]);

  //  load notes on mount
  useEffect(() => {
    dispatch(fetchAllNotes());
    //dispatch(syncNotes()); //Offline changes will never reach the backend unless you explicitly trigger sync.
  }, [dispatch]);

  useEffect(() => {
  const unsubscribe = NetInfo.addEventListener(state => {
    if (state.isConnected && state.isInternetReachable) {
      dispatch(syncNotes());
    }
  });

  return () => unsubscribe();
}, [dispatch]);


  const CARD_COLORS = [
    ['#5B5BCF', '#3F3D9E'],
    ['#F48FB1', '#EC407A'],
    ['#81C784', '#438045ff'],
    ['#FFB74D', '#b57426ff'],
    ['#BA68C8', '#8E24AA'],
  ];

  const getNoteColor = (id: string) => {
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
      hash = id.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % CARD_COLORS.length;
    return CARD_COLORS[index];
  };

  //  memoized renderItem
  const renderItem = useCallback(
    ({ item }: { item: Note }) => (
      <NoteCard
        time={new Date(item.updatedAt).toLocaleString()}
        title={item.title}
        description={item.content}
        colors={getNoteColor(item.id)}
        isDirty={item.isDirty}
        isBookMarked={item.ISbookMarked}
        onToggleBookmark={() => dispatch(toggleBookmark(item.id))}
        onPress={() => navigation.navigate('NoteEditor', { noteId: item.id })}
      />
    ),
    [navigation],
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>My Notes</Text>
            <Text style={styles.subtitle}>
              Your daily notes that remind you
            </Text>
          </View>
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <TextInput
            placeholder="Search"
            placeholderTextColor="#999"
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
        </View>

        {/* TABS */}
        <View style={styles.tabs}>
          {['all', 'office', 'home'].map(tab => (
            <Text
              key={tab}
              style={[styles.tab, activeTab === tab && styles.activeTab]}
              onPress={() => setActiveTab(tab as any)}
            >
              {tab === 'all'
                ? 'All notes'
                : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          ))}
        </View>

        {/* CONTENT STATES */}
        {loading ? (
          <Text style={{ textAlign: 'center', marginTop: 40 }}>
            Loading notes…
          </Text>
        ) : error ? (
          <Text style={{ textAlign: 'center', marginTop: 40 }}>
            Error loading notes: {error}
          </Text>
        ) : (
          <FlatList
            data={filteredByTab}
            keyExtractor={item => item.id}
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 120 }}
            initialNumToRender={6}
            maxToRenderPerBatch={6}
            windowSize={10}
            removeClippedSubviews
            ListEmptyComponent={
              <Text style={{ textAlign: 'center', marginTop: 40 }}>
                {search
                  ? 'No matching notes.'
                  : 'No notes available. Create a new note!'}
              </Text>
            }
          />
        )}

        {/* FAB */}
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate('NoteEditor', {})}
        >
          <Text style={styles.fabText}>＋</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default NoteListPage;
