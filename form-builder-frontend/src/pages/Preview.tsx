import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getForm } from "../api/formApi";
import type { Form } from "../utils/types";

export default function Preview() {
  const { id } = useParams();
  const [form, setForm] = useState<Form | null>(null);

  useEffect(() => {
    if (id) getForm(id).then((res) => setForm(res.data));
  }, [id]);

  if (!form) return <p>Loading...</p>;

  return (
    <div>
      <h1>{form.title}</h1>
      <p>{form.description}</p>
      <ul>
        {form.fields.map((f, idx) => (
          <li key={idx}>
            {f.label} ({f.type})
          </li>
        ))}
      </ul>
    </div>
  );
}
