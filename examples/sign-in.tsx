import * as React from "react";
import { Button } from "../components/button";
import { Field, Input, PasswordInput } from "../components/field";
import { Notice } from "../components/status";
import { BerthPlan } from "./berth-plan";
import { berths } from "./data";
import { navigate } from "./router";
import { Wordmark } from "./shell";

export function SignInScreen() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<{ email?: string; password?: string }>({});
  const [failed, setFailed] = React.useState(false);
  const [pending, setPending] = React.useState(false);
  const check = (values: { email: string; password: string }) => ({
    email: /^\S+@\S+\.\S+$/.test(values.email.trim()) ? undefined : "Enter your full email address",
    password: values.password ? undefined : "Enter your password",
  });
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (pending) return;
    const found = check({ email, password });
    setErrors(found);
    setFailed(false);
    if (found.email || found.password) return document.getElementById(found.email ? "sign-in-email" : "sign-in-password")?.focus();
    setPending(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setPending(false);
    if (password === "harbour") navigate("/examples/today");
    else setFailed(true);
  };
  return (
    <main id="main" className="grid min-h-dvh lg:grid-cols-[minmax(26rem,2fr)_3fr]">
      <div className="flex flex-col justify-between gap-12 px-6 py-8 sm:px-12">
        <a href="#/examples/landing" className="w-fit pointer-coarse:py-2.5"><Wordmark /></a>
        <form noValidate onSubmit={submit} className="grid w-full max-w-sm gap-6">
          <h1 className="text-xl font-semibold">Sign in</h1>
          {failed && <Notice tone="danger" title="That email and password don't match">Check both, or reset your password. In this example the password is “harbour”.</Notice>}
          <Field label="Email" error={errors.email}><Input id="sign-in-email" type="email" autoComplete="username" value={email} onChange={(event) => { setEmail(event.target.value); if (errors.email) setErrors({ ...errors, email: check({ email: event.target.value, password }).email }); }} /></Field>
          <Field label="Password" error={errors.password}><PasswordInput id="sign-in-password" value={password} onChange={(event) => { setPassword(event.target.value); if (errors.password) setErrors({ ...errors, password: undefined }); }} /></Field>
          <Button type="submit" size="lg" pending={pending}>Sign in</Button>
        </form>
        <p className="text-muted">New here? Your harbour master sends the invitation.</p>
      </div>
      <div aria-hidden="true" className="hidden content-center border-l border-line bg-sunken px-12 lg:grid"><BerthPlan berths={berths} className="mx-auto w-full max-w-2xl" /></div>
    </main>
  );
}
