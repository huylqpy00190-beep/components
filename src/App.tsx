import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/components/feedback/ToastNotification';
import { ComponentShowcasePage } from '@/pages/ComponentShowcasePage';

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ComponentShowcasePage />
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
