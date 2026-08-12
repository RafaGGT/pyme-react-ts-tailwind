import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <>
    <div className="min-h-screen bg-gray-400 flex items-center justify-center">
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
    </div>
    </>
  );
}

export default App;