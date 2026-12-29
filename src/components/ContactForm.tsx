import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [status, setStatus] = useState<{
    type: "idle" | "loading" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus({ type: "loading", message: "Sending your inquiry…" });
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      if (!response.ok) {
        const result: unknown = await response.json().catch(() => null);
        const message =
          result &&
          typeof result === "object" &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Your inquiry could not be sent. Please try again later.";
        setStatus({ type: "error", message });
        return;
      }
      form.reset();
      setStatus({
        type: "success",
        message: "Thank you! Your inquiry has been received.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Could not connect. Please check your connection and try again.",
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-heading">
        <p className="eyebrow">A NOTE TO THE CHEF</p>
        <h2>Let's make it <em>memorable.</em></h2>
      </div>
      <div className="field">
        <Label htmlFor="name">Your name</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          placeholder="How should I address you?"
          required
          maxLength={100}
        />
      </div>
      <div className="field">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          maxLength={254}
        />
      </div>
      <div className="field field-message">
        <Label htmlFor="message">Tell me a little more</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Your occasion, ideas, or anything else you'd like to share..."
          rows={4}
          required
          maxLength={5000}
        />
      </div>
      <Button
        type="submit"
        className="send-button"
        disabled={status.type === "loading"}
      >
        {status.type === "loading" ? "Sending..." : "Send inquiry"}{" "}
        <ArrowUpRight size={17} aria-hidden="true" />
      </Button>
      <p
        className={`form-status ${status.type}`}
        role="status"
        aria-live="polite"
      >
        {status.message}
      </p>
    </form>
  );
}
