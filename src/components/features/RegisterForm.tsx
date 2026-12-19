"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { authApi, networkMessage } from "@/lib/api";
import { pendingEmail } from "@/lib/pending-email";
import { isValidEmail, isValidPassword } from "@/lib/validation";
import { Alert } from "../ui/Alert";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { AuthCard } from "./AuthCard";

type Errors = Partial<Record<"name" | "email" | "password" | "confirm" | "terms", string>>;

export function RegisterForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<Errors>({});
  const [failure, setFailure] = useState<string>();
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const password = String(data.get("password"));

    const next: Errors = {
      name: name ? undefined : "Saisissez votre nom complet.",
      email: isValidEmail(email) ? undefined : "Saisissez une adresse e-mail valide.",
      password: isValidPassword(password) ? undefined : "Au moins 8 caractères.",
      confirm: password === String(data.get("confirm")) ? undefined : "Les mots de passe ne correspondent pas.",
      terms: data.get("terms") ? undefined : "Vous devez accepter les conditions.",
    };
    setErrors(next);
    setFailure(undefined);
    if (Object.values(next).some(Boolean)) return;

    setPending(true);
    try {
      await authApi.register(name, email, password);
      pendingEmail.set(email);
      router.push("/verification-email");
    } catch (error) {
      setFailure(networkMessage(error));
    } finally {
      setPending(false);
    }
  }

  return (
    <AuthCard title="Inscription" description="Créez votre compte pour retrouver votre espace membre.">
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {failure && <Alert title="Inscription impossible">{failure}</Alert>}
        <Input name="name" label="Nom complet" placeholder="Ex. Camille Martin" autoComplete="name" maxLength={100} error={errors.name} />
        <Input name="email" type="email" label="Adresse e-mail" placeholder="camille@exemple.com" autoComplete="email" maxLength={254} error={errors.email} />
        <Input name="password" type="password" label="Mot de passe" placeholder="Créez un mot de passe" autoComplete="new-password" maxLength={128} error={errors.password} />
        <Input name="confirm" type="password" label="Confirmer le mot de passe" placeholder="Saisissez-le à nouveau" autoComplete="new-password" maxLength={128} error={errors.confirm} />
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="terms" className="mt-1 size-4 accent-brand-700" />
          <span>J’accepte les conditions d’utilisation et la politique de confidentialité.</span>
        </label>
        {errors.terms && <p className="text-xs text-brand-700">{errors.terms}</p>}
        <Button type="submit" fullWidth disabled={pending}>{pending ? "Création…" : "Créer mon compte"}</Button>
        <p className="text-center text-sm font-semibold text-brand-700">
          Déjà membre ? <Link href="/espace-membre" className="underline">Se connecter</Link>
        </p>
      </form>
    </AuthCard>
  );
}
