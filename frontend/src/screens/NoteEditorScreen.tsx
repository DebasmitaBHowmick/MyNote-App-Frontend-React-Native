
import { View, Text, TextInput, TouchableOpacity, Alert} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useDispatch, useSelector, } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { RootStackParamList } from '../component/AppNavigator';
import type { Note } from '../core/Note';
import { addNotes, updateNote, deleteNote } from '../store/noteSlice';
import { useEffect, useState } from 'react';
import styles from '../styles/EditorNoteStyles';



type Props = NativeStackScreenProps<
  RootStackParamList,
  "NoteEditor">;

const NoteEditorScreen = ({navigation, route}: Props) => {

    const dispatch = useDispatch<AppDispatch>();
    const noteId = route.params?.noteId;

    // Find note in Redux (if editing)
  const existingNote = useSelector((state: RootState) =>
    state.notes.notes.find((n) => n.id === noteId)
  );

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  //load existimg notes into state if editing  
  useEffect(() => {
    if (existingNote) {
      setTitle(existingNote.title);
      setContent(existingNote.content);
    }
  }, [existingNote]);

//Autosave to redux on title or content change

useEffect(() => {

    if(!title && !content) return;

    const timeOut = setTimeout(()=> {
        if(existingNote){
            //update existing note
            dispatch(updateNote({
                ...existingNote, title, content, updatedAt: Date.now(), version: existingNote.version + 1, isDirty: true
            }));
        }else{
            //create new note
            const newNote: Note={
              id: `note-${Date.now()}`,
              title, content, updatedAt: Date.now(), createdAt: Date.now(), deleted: false,
              version: 1,
              isDirty: true,
              category: "home",
              ISbookMarked: false
            };
            dispatch(addNotes(newNote));
            navigation.setParams({noteId: newNote.id});
        }
    }, 500);

    return ()=> clearTimeout(timeOut);
}, [existingNote, title, content, dispatch, navigation]);
 
const handleDelete = () => {
  if (!noteId) return;

  Alert.alert(
    "Delete note?",
    "This action cannot be undone",
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          dispatch(deleteNote(noteId));
          navigation.goBack();
        },
      },
    ]
  );
};

  return (
     <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.headerBtn}>←</Text>
          </TouchableOpacity>

          {existingNote && (
            <TouchableOpacity onPress={handleDelete}>
              <Text style={styles.deleteBtn}>Delete</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* TITLE */}
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Title"
          placeholderTextColor="#AAA"
          style={styles.titleInput}
        />

        {/* CONTENT */}
        <TextInput
          value={content}
          onChangeText={setContent}
          placeholder="Start writing your note..."
          placeholderTextColor="#AAA"
          style={styles.contentInput}
          multiline
          textAlignVertical="top"
        />

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Saved locally
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default NoteEditorScreen;