"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { INTERESTS, INTEREST_EVENT, type Interest } from "@/lib/interests";

const initialState = {
  message: "",
  errors: undefined,
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="h-12 w-full text-base font-bold sm:w-auto sm:px-10">
      {pending ? "Sending..." : "Send Message"}
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const interestRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const onInterest = (event: Event) => {
      if (interestRef.current) {
        interestRef.current.value = (event as CustomEvent<Interest>).detail;
      }
    };
    window.addEventListener(INTEREST_EVENT, onInterest);
    return () => window.removeEventListener(INTEREST_EVENT, onInterest);
  }, []);

  useEffect(() => {
    if (state.success) {
      toast({
        title: "Success!",
        description: state.message,
      });
      formRef.current?.reset();
    } else if (state.message && state.errors) {
       toast({
        title: "Error",
        description: state.message,
        variant: "destructive",
      });
    }
  }, [state, toast]);

  return (
    <form ref={formRef} action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-base">Name</Label>
        <Input
          id="name"
          name="name"
          autoComplete="name"
          minLength={2}
          aria-invalid={!!state.errors?.name}
          aria-describedby={state.errors?.name ? "name-error" : undefined}
          required
          className="h-12 bg-card text-base"
        />
        {state.errors?.name && <p id="name-error" className="text-sm text-destructive">{state.errors.name.join(", ")}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="email" className="text-base">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!state.errors?.email}
          aria-describedby={state.errors?.email ? "email-error" : undefined}
          required
          className="h-12 bg-card text-base"
        />
        {state.errors?.email && <p id="email-error" className="text-sm text-destructive">{state.errors.email.join(", ")}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="interest" className="text-base">I&rsquo;m interested in</Label>
        <select
          ref={interestRef}
          id="interest"
          name="interest"
          defaultValue=""
          required
          aria-invalid={!!state.errors?.interest}
          aria-describedby={state.errors?.interest ? "interest-error" : undefined}
          className="h-12 w-full rounded-md border border-input bg-card px-3 text-base text-card-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <option value="" disabled>Choose one</option>
          {INTERESTS.map((interest) => (
            <option key={interest} value={interest}>{interest}</option>
          ))}
        </select>
        {state.errors?.interest && <p id="interest-error" className="text-sm text-destructive">{state.errors.interest.join(", ")}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="message" className="text-base">Message</Label>
        <Textarea
          id="message"
          name="message"
          aria-invalid={!!state.errors?.message}
          aria-describedby={state.errors?.message ? "message-error" : undefined}
          required
          minLength={10}
          rows={5}
          className="bg-card text-base"
        />
        {state.errors?.message && <p id="message-error" className="text-sm text-destructive">{state.errors.message.join(", ")}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}
