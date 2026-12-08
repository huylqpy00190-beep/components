import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/components/feedback/ToastNotification';
import { ShowcaseShell } from '@/showcase/ShowcaseShell';

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ShowcaseShell />
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
