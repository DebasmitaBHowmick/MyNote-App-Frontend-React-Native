import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import NoteListPage from "../screens/NoteListPage";
import NoteEditorScreen from "../screens/NoteEditorScreen";

export type RootStackParamList = {
  NoteList: undefined;
  NoteEditor: { noteId?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
        <Stack.Navigator screenOptions={{headerShown: false}}>
            <Stack.Screen name="NoteList" component={NoteListPage} />
            <Stack.Screen name="NoteEditor" component={NoteEditorScreen} />
        </Stack.Navigator>
    </NavigationContainer>
  )
}

export default AppNavigator