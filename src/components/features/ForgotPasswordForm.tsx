"use client";

import { MailCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { authApi, networkMessage } from "@/lib/api";
import { isValidEmail } from "@/lib/validation";
import { Alert } from "../ui/Alert";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { AuthCard } from "./AuthCard";

const RESEND_DELAY_S = 60;

export function ForgotPasswordForm() {
  const [error, setError] = useState<string>();
  const [sentTo, setSentTo] = useState<string>();
  const [pending, setPending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function send(email: string) {
    setPending(true);
    setError(undefined);
    try {
      await authApi.forgotPassword(email);
      setSentTo(email);
      setCooldown(RESEND_DELAY_S);
    } catch (failure) {
      setError(networkMessage(failure));
    } finally {
      setPending(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const email = String(new FormData(event.currentTarget).get("email")).trim();
    if (!isValidEmail(email)) return setError("Saisissez une adresse e-mail valide.");
    void send(email);
  }

  if (sentTo) {
    return (
      <AuthCard icon={MailCheck} title="Vérifiez votre boîte mail" description="Un lien vous permettra de choisir un nouveau mot de passe.">
        {/* Réponse neutre : on ne révèle jamais si le compte existe. */}
        <Alert tone="success" title="Demande prise en compte">
          Si un compte correspond à cette adresse, vous recevrez un lien de réinitialisation.
        </Alert>
        {error && <Alert title="Envoi impossible">{error}</Alert>}
        <div className="space-y-3">
          <Button href="/espace-membre" fullWidth>Retour à la connexion</Button>
          <Button variant="outline" fullWidth disabled={pending || cooldown > 0} onClick={() => void send(sentTo)}>
            {cooldown > 0 ? `Renvoyer le lien (${cooldown} s)` : "Renvoyer le lien"}
          </Button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Mot de passe oublié" description="Saisissez l’adresse e-mail associée à votre compte.">
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <Input name="email" type="email" label="Adresse e-mail" placeholder="vous@exemple.com" autoComplete="email" maxLength={254} error={error} />
        <Button type="submit" fullWidth disabled={pending}>{pending ? "Envoi…" : "Envoyer le lien"}</Button>
        <Link href="/espace-membre" className="block text-center text-sm font-semibold text-brand-700 hover:underline">
          Retour à la connexion
        </Link>
      </form>
    </AuthCard>
  );
}
