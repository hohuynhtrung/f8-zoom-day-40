import { Provider as ReduxProvider } from "./context/ReduxContext";
import { store } from "./store";
import AppRouter from "./components/AppRouter";

function App() {
  return (
    <ReduxProvider store={store}>
      <AppRouter />
    </ReduxProvider>
  );
}

export default App;
