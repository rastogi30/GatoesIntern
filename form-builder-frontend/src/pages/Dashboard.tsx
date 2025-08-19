import { useEffect, useState } from "react";
import { getForms } from "../api/formApi";
import type { Form } from "../utils/types";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [forms, setForms] = useState<Form[]>([]);

  useEffect(() => {
    getForms().then((res) => setForms(res.data));
  }, []);

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Dashboard</h1>
      <Link to="/builder" className="bg-blue-500 text-white px-3 py-1 rounded">+ Create Form</Link>
      <ul className="mt-4">
        {forms.map((f) => (
          <li key={f._id} className="p-2 border-b">
            {f.title} — <Link to={`/preview/${f._id}`}>Preview</Link> |{" "}
            <Link to={`/forms/${f._id}`}>Public Link</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
