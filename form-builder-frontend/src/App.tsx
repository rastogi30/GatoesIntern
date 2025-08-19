import { Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import FormBuilder from "./pages/FormBuilder";
import Preview from "./pages/Preview";
import PublicForm from "./pages/PublicForm";

function App() {
  return (
    <div className="p-4">
      <nav className="mb-4">
        <Link to="/">Dashboard</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/builder" element={<FormBuilder />} />
        <Route path="/preview/:id" element={<Preview />} />
        <Route path="/forms/:id" element={<PublicForm />} />
      </Routes>
    </div>
  );
}

export default App;
