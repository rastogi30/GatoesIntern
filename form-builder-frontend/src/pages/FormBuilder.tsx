import { useState } from "react";
import { createForm } from "../api/formApi";
import type { Field, Form } from "../utils/types";
import { useNavigate } from "react-router-dom";

export default function FormBuilder() {
  const [title, setTitle] = useState("");
  const [fields, setFields] = useState<Field[]>([]);
  const navigate = useNavigate();

  const addField = (type: string) => {
    setFields([...fields, { type, label: `${type} field` }]);
  };

  const saveForm = async () => {
    const form: Form = { title, fields, status: "draft" };
    await createForm(form);
    navigate("/");
  };

  return (
    <div>
      <h1 className="text-xl mb-4">Form Builder</h1>
      <input
        placeholder="Form Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-1 mb-2"
      />
      <div className="mb-2">
        <button onClick={() => addField("text")}>+ Text</button>
        <button onClick={() => addField("email")}>+ Email</button>
        <button onClick={() => addField("textarea")}>+ Textarea</button>
      </div>

      <ul>
        {fields.map((f, idx) => (
          <li key={idx}>{f.label} ({f.type})</li>
        ))}
      </ul>

      <button onClick={saveForm} className="bg-green-500 text-white px-3 py-1 rounded mt-3">Save</button>
    </div>
  );
}
