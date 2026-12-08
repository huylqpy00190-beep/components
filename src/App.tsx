import { ThemeProvider } from '@/context/ThemeContext';
import { ShowcaseShell } from '@/showcase/ShowcaseShell';

export function App() {
  return (
    <ThemeProvider>
      <ShowcaseShell />
    </ThemeProvider>
  );
}

export default App;
