"use client";

import { FormEvent, useState } from "react";
import { districtOptions } from "@/lib/content";
import { normalizeJoinInput, validateJoinInput, type JoinErrors } from "@/lib/join";

const initial = {
  name: "",
  email: "",
  district: "",
  topic: "",
  website: "",
};

export function JoinForm() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<JoinErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = normalizeJoinInput(values);
    const clientErrors = validateJoinInput(input);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setStatus("error");
      setMessage("Please check the form and try again.");
      return;
    }

    setStatus("submitting");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: JoinErrors;
      };

      if (!response.ok) {
        setErrors(payload.errors ?? {});
        setStatus("error");
        setMessage(payload.message ?? "Please check the form and try again.");
        return;
      }

      setStatus("success");
      setMessage(payload.message ?? "You're on the list. Welcome to the District.");
      setValues(initial);
    } catch {
      setStatus("error");
      setMessage("The District could not save that just now. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="join-success" role="status">
        <p className="kicker">Received</p>
        <h3>See you in the District.</h3>
        <p>{message}</p>
        <button className="button button-secondary" type="button" onClick={() => setStatus("idle")}>
          Send another note
        </button>
      </div>
    );
  }

  return (
    <form className="join-form" onSubmit={onSubmit} noValidate>
      <div className="form-grid">
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => {
              setValues((current) => ({ ...current, name: event.target.value }));
              setErrors((current) => ({ ...current, name: undefined }));
              setMessage("");
              setStatus("idle");
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            required
          />
          {errors.name ? (
            <span className="field-error" id="error-name">
              {errors.name}
            </span>
          ) : null}
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => {
              setValues((current) => ({ ...current, email: event.target.value }));
              setErrors((current) => ({ ...current, email: undefined }));
              setMessage("");
              setStatus("idle");
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            required
          />
          {errors.email ? (
            <span className="field-error" id="error-email">
              {errors.email}
            </span>
          ) : null}
        </label>
      </div>
      <label>
        Preferred District
        <select
          name="district"
          value={values.district}
          onChange={(event) => {
            setValues((current) => ({ ...current, district: event.target.value }));
            setErrors((current) => ({ ...current, district: undefined }));
            setMessage("");
            setStatus("idle");
          }}
          aria-invalid={Boolean(errors.district)}
          aria-describedby={errors.district ? "error-district" : undefined}
          required
        >
          <option value="">Choose a neighborhood</option>
          {districtOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
        {errors.district ? (
          <span className="field-error" id="error-district">
            {errors.district}
          </span>
        ) : null}
      </label>
      <label>
        Topic suggestion
        <textarea
          name="topic"
          rows={5}
          maxLength={1000}
          placeholder="A conversation you want to hear, or leave this blank to stay in touch."
          value={values.topic}
          onChange={(event) => {
            setValues((current) => ({ ...current, topic: event.target.value }));
            setErrors((current) => ({ ...current, topic: undefined }));
            setMessage("");
            setStatus("idle");
          }}
          aria-invalid={Boolean(errors.topic)}
          aria-describedby={errors.topic ? "error-topic" : undefined}
        />
        {errors.topic ? (
          <span className="field-error" id="error-topic">
            {errors.topic}
          </span>
        ) : null}
      </label>
      <div className="hp-field" aria-hidden="true">
        <label>
          Website
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => setValues((current) => ({ ...current, website: event.target.value }))}
          />
        </label>
      </div>
      <p className="form-note">
        We collect your name, email, preferred District, and an optional topic note.
      </p>
      {status === "error" && message ? (
        <p className="form-error" role="alert">
          {message}
        </p>
      ) : null}
      <button className="button button-primary" type="submit" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending" : "Join the District"}
      </button>
    </form>
  );
}
