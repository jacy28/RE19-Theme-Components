import React, { useState } from "react";
import withTheme from "./hocs/withTheme";
import Card from "./components/Card";

const ThemedApp = withTheme(({ theme, setTheme }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 min-h-screen p-6">
      <div className="flex gap-4">
        <button
          onClick={() => setTheme("light")}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg"
        >
          Light Mode
        </button>
        <button
          onClick={() => setTheme("dark")}
          className="px-4 py-2 bg-gray-800 text-white rounded-lg"
        >
          Dark Mode
        </button>
      </div>

      <Card
        title="Themed Component"
        content="Now the entire body follows the theme 🚀"
      />
    </div>
  );
});

function App() {
  const [theme, setTheme] = useState("light");
  return <ThemedApp theme={theme} setTheme={setTheme} />;
}

export default App;
