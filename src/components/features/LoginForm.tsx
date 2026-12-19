"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authApi, networkMessage } from "@/lib/api";
import { safeRedirect } from "@/lib/safe-redirect";
import { isValidEmail } from "@/lib/validation";
import { Alert } from "../ui/Alert";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { AuthCard } from "./AuthCard";

type Errors = { email?: string; password?: string };

export function LoginForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [failure, setFailure] = useState<string>();
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));

    const next: Errors = {
      email: isValidEmail(email) ? undefined : "Saisissez une adresse e-mail valide.",
      password: password ? undefined : "Saisissez votre mot de passe.",
    };
    setErrors(next);
    setFailure(undefined);
    if (next.email || next.password) return setFailure("Vérifiez les champs ci-dessous, puis réessayez.");

    setPending(true);
    try {
      await authApi.login(email, password);
      // Le paramètre ?next= est contrôlé : seules les routes internes sont acceptées.
      router.replace(safeRedirect(new URLSearchParams(window.location.search).get("next")));
    } catch (error) {
      // Message volontairement identique pour « compte inconnu » et « mauvais mot de passe » (anti-énumération).
      const credentials = error instanceof Error && error.message === "invalid_credentials";
      setFailure(credentials ? "E-mail ou mot de passe incorrect." : networkMessage(error));
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthCard title="Connexion" description="Accédez à votre espace membre MYWMA.">
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {failure && <Alert title="Connexion impossible">{failure}</Alert>}
        <Input name="email" type="email" label="Adresse e-mail" placeholder="vous@exemple.com" autoComplete="email" maxLength={254} error={errors.email} />
        <Input name="password" type="password" label="Mot de passe" placeholder="Saisissez votre mot de passe" autoComplete="current-password" maxLength={128} error={errors.password} />
        <Link href="/mot-de-passe-oublie" className="block text-center text-sm font-semibold text-brand-700 hover:underline">
          Mot de passe oublié ?
        </Link>
        <Button type="submit" fullWidth disabled={pending}>{pending ? "Connexion…" : failure ? "Réessayer" : "Se connecter"}</Button>
        <p className="text-center text-sm font-semibold text-brand-700">
          Nouveau sur MYWMA ? <Link href="/inscription" className="underline">Créer un compte</Link>
        </p>
      </form>
    </AuthCard>
  );
}
