"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { authApi, networkMessage } from "@/lib/api";
import { isValidPassword } from "@/lib/validation";
import { Alert } from "../ui/Alert";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { AuthCard } from "./AuthCard";

type Errors = { password?: string; confirm?: string };

export function ResetPasswordForm() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [failure, setFailure] = useState<string>();
  const [pending, setPending] = useState(false);

  useEffect(() => {
    // Le jeton est lu une fois puis retiré de l'URL (historique, favoris, copier-coller).
    const value = new URLSearchParams(window.location.search).get("token");
    if (value) {
      setToken(value);
      window.history.replaceState(null, "", window.location.pathname);
    }
    setReady(true);
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !token) return;
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password"));
    const next: Errors = {
      password: isValidPassword(password) ? undefined : "Au moins 8 caractères.",
      confirm: password === String(data.get("confirm")) ? undefined : "Les mots de passe ne correspondent pas.",
    };
    setErrors(next);
    setFailure(undefined);
    if (next.password || next.confirm) return;

    setPending(true);
    try {
      await authApi.resetPassword(token, password);
      router.replace("/espace-membre");
    } catch (error) {
      const expired = error instanceof Error && error.message === "token_expired";
      setFailure(expired ? "Ce lien a expiré. Demandez-en un nouveau." : networkMessage(error));
    } finally {
      setPending(false);
    }
  }

  if (ready && !token) {
    return (
      <AuthCard title="Réinitialisation" description="Choisissez un nouveau mot de passe pour votre compte.">
        <Alert title="Lien invalide ou expiré">Demandez un nouveau lien de réinitialisation.</Alert>
        <Button href="/mot-de-passe-oublie" fullWidth>Demander un nouveau lien</Button>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Réinitialisation" description="Choisissez un nouveau mot de passe pour votre compte.">
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {failure && <Alert title="Réinitialisation impossible">{failure}</Alert>}
        <Input name="password" type="password" label="Nouveau mot de passe" placeholder="Saisissez un nouveau mot de passe" autoComplete="new-password" maxLength={128} error={errors.password} />
        <Input name="confirm" type="password" label="Confirmer le mot de passe" placeholder="Saisissez-le à nouveau" autoComplete="new-password" maxLength={128} error={errors.confirm} />
        <Button type="submit" fullWidth disabled={pending || !ready}>{pending ? "Enregistrement…" : "Réinitialiser le mot de passe"}</Button>
        <Link href="/espace-membre" className="block text-center text-sm font-semibold text-brand-700 hover:underline">
          Retour à la connexion
        </Link>
      </form>
    </AuthCard>
  );
}
