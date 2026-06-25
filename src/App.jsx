import { useEffect } from "react";
import RouterApp from "./Routers";
import { useTheme } from "./ThemeContext";

function App() {

  const { theme } = useTheme();

  useEffect(() => {
    document.documentElement.style.setProperty('--text-color', theme.text);
    document.documentElement.style.setProperty('--bg-color', theme.bgColor || '#050505');
    document.documentElement.style.setProperty('--main-color', '#FFBC34');
  }, [theme]);

  return (
    <body style={{
      background: theme.background,
      color: theme.text,
      backgroundImage: theme.backgroundImage,
      backgroundSize: 'cover',
      width: '100vw'
    }}>
      <RouterApp />
    </body>
  )
}

export default App
