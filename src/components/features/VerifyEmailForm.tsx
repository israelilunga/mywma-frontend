"use client";

import { MailCheck } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { ApiError, authApi, networkMessage } from "@/lib/api";
import { pendingEmail } from "@/lib/pending-email";
import { isValidOtp } from "@/lib/validation";
import { Alert } from "../ui/Alert";
import { Button } from "../ui/Button";
import { OtpInput } from "../ui/OtpInput";
import { AuthCard } from "./AuthCard";

type Status = "idle" | "invalid" | "expired" | "error" | "resent";

const RESEND_DELAY_S = 60;

export function VerifyEmailForm() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => setEmail(pendingEmail.get()), []);
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (pending) return;
    if (!isValidOtp(code)) { setStatus("invalid"); setMessage("Saisissez les 6 chiffres du code."); return; }
    setPending(true);
    try {
      await authApi.verifyEmail(email ?? "", code);
      pendingEmail.clear();
      router.replace("/espace-membre");
    } catch (error) {
      if (error instanceof ApiError && error.code === "code_expired") setStatus("expired");
      else if (error instanceof ApiError && error.code === "code_invalid") { setStatus("invalid"); setMessage("Code incorrect. Vérifiez-le puis réessayez."); }
      else { setStatus("error"); setMessage(networkMessage(error)); }
    } finally {
      setPending(false);
    }
  }

  async function resend() {
    if (pending || cooldown > 0) return;
    setPending(true);
    try {
      await authApi.resendCode(email ?? "");
      setCode("");
      setStatus("resent");
      setCooldown(RESEND_DELAY_S);
    } catch (error) {
      setStatus("error");
      setMessage(networkMessage(error));
    } finally {
      setPending(false);
    }
  }

  const expired = status === "expired";
  const resendLabel = cooldown > 0 ? `Renvoyer le code (${cooldown} s)` : "Renvoyer le code";

  return (
    <AuthCard
      icon={MailCheck}
      title="Vérification e-mail"
      description={email ? `Saisissez le code à 6 chiffres envoyé à ${email}.` : "Saisissez le code à 6 chiffres envoyé à votre adresse e-mail."}
    >
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        {expired && <Alert title="Code expiré">Demandez un nouveau code avant de réessayer.</Alert>}
        {(status === "invalid" || status === "error") && <Alert title="Vérification impossible">{message}</Alert>}
        {status === "resent" && <Alert tone="success" title="Nouveau code envoyé">Consultez votre boîte e-mail.</Alert>}

        <OtpInput label="Code de vérification" value={code} onChange={setCode} invalid={status === "invalid"} disabled={expired || pending} />

        {!expired && <Button type="submit" fullWidth disabled={pending}>{pending ? "Vérification…" : "Vérifier mon e-mail"}</Button>}
        <Button type="button" variant={expired ? "primary" : "outline"} fullWidth disabled={pending || cooldown > 0} onClick={resend}>
          {resendLabel}
        </Button>
        <Link href="/inscription" className="block text-center text-sm font-semibold text-brand-700 hover:underline">
          Modifier mon adresse e-mail
        </Link>
      </form>
    </AuthCard>
  );
}
