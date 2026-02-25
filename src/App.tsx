import { ThemeProvider } from "./contexts/ThemeContext";
import { I18nProvider } from "./contexts/I18nContext";
import { Layout } from "./components/portfolio";
import "./index.css";

export function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <Layout />
      </I18nProvider>
    </ThemeProvider>
  );
}

export default App;
