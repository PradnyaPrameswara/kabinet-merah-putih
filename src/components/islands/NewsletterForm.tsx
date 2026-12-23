import { useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { UiStrings } from "@/data/ui";

interface NewsletterFormProps {
  labels: UiStrings["newsletter"];
}

export function NewsletterForm({ labels }: NewsletterFormProps) {
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>): void => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="newsletter-email" className="sr-only">
        {labels.label}
      </label>
      <div className="flex items-center border-b border-slate-400 focus-within:border-white">
        <Input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          required
          placeholder={labels.placeholder}
          className="h-11 border-0 px-0 text-white shadow-none placeholder:text-slate-400 focus-visible:ring-0"
        />
        <Button type="submit" className="caps h-11 text-xs bg-transparent pr-0 text-white hover:bg-transparent hover:underline">
          {labels.submit}
        </Button>
      </div>
      <p aria-live="polite" className="mt-3 min-h-10 text-sm text-gold-bright">
        {submitted ? labels.done : ""}
      </p>
    </form>
  );
}
