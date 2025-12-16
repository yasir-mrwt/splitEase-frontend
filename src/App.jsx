import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { GroupProvider } from "./context/GroupContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <Router>
      <GroupProvider>
        <AppRoutes />
      </GroupProvider>
    </Router>
  );
}

export default App;
