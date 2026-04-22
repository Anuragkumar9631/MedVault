import { Provider } from 'react-redux';
import { store } from './store';
import Healthcare from './Healthcare';

function App() {
  return (
    <Provider store={store}>
      <Healthcare />
    </Provider>
  );
}

export default App;
