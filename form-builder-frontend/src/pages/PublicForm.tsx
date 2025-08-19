import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getForm, submitForm } from "../api/formApi";
import type { Form } from "../utils/types";

export default function PublicForm() {
  const { id } = useParams();
  const [form, setForm] = useState<Form | null>(null);
  const [responses, setResponses] = useState<any>({});

  useEffect(() => {
    if (id) getForm(id).then((res) => setForm(res.data));
  }, [id]);

  const handleChange = (field: string, value: string) => {
    setResponses({ ...responses, [field]: value });
  };

  const handleSubmit = async () => {
    if (id) {
      await submitForm(id, responses);
      alert("Form submitted ✅");
    }
  };

  if (!form) return <p>Loading...</p>;

  return (
    <div>
      <h1>{form.title}</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        {form.fields.map((f, idx) => (
          <div key={idx} className="mb-2">
            <label>{f.label}</label>
            <input
              type={f.type}
              placeholder={f.placeholder}
              required={f.required}
              onChange={(e) => handleChange(f.label, e.target.value)}
              className="border p-1"
            />
          </div>
        ))}
        <button type="submit" className="bg-blue-500 text-white px-3 py-1 rounded">
          Submit
        </button>
      </form>
    </div>
  );
}
