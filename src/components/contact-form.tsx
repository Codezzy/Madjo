"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const initialState = {
  message: "",
  errors: undefined,
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
      {pending ? "Sending..." : "Send Message"}
    </Button>
  );
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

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
    <form ref={formRef} action={formAction} className="space-y-4">
      <div className="space-y-1">
        <Input 
          id="name" 
          name="name" 
          placeholder="Name" 
          required 
          className="bg-background"
        />
        {state.errors?.name && <p className="text-sm text-destructive">{state.errors.name.join(", ")}</p>}
      </div>
      <div className="space-y-1">
        <Input 
          id="email" 
          name="email" 
          type="email" 
          placeholder="Email" 
          required 
          className="bg-background"
        />
        {state.errors?.email && <p className="text-sm text-destructive">{state.errors.email.join(", ")}</p>}
      </div>
      <div className="space-y-1">
        <Textarea 
          id="message" 
          name="message" 
          placeholder="Message" 
          required 
          rows={5}
          className="bg-background"
        />
        {state.errors?.message && <p className="text-sm text-destructive">{state.errors.message.join(", ")}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}
