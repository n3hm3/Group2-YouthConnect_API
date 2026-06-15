import { useState } from "react";

const emptyForm = {
  title: "",
  description: "",
  company: "",
  location: "",
  salary_range: ""
};

export default function JobForm({ initialValue = emptyForm, submitLabel, onSubmit, disabled }) {
  const [form, setForm] = useState({ ...emptyForm, ...initialValue });

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      ...form,
      salary_range: form.salary_range || null
    });
  }

  return (
    <form className="industrial-form" onSubmit={handleSubmit}>
      <label>
        Job title
        <input name="title" value={form.title} onChange={updateField} required />
      </label>
      <label>
        Company
        <input name="company" value={form.company} onChange={updateField} required />
      </label>
      <label>
        Location
        <input name="location" value={form.location} onChange={updateField} required />
      </label>
      <label>
        Salary range
        <input name="salary_range" value={form.salary_range || ""} onChange={updateField} placeholder="Optional" />
      </label>
      <label className="wide">
        Description
        <textarea name="description" value={form.description} onChange={updateField} required rows={6} />
      </label>
      <button className="primary-button wide" type="submit" disabled={disabled}>
        {submitLabel}
      </button>
    </form>
  );
}
