/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */


import { useColorScheme,  } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './frontend/src/store';
import AppNavigator from './frontend/src/component/AppNavigator';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}



export default App;
