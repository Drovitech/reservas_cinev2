import { useState, useMemo } from "react";
import InputField from "./InputField";
import { Loader2 } from "lucide-react";

export default function RegisterForm({ onSwitchMode }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const emailValid = useMemo(() => /\S+@\S+\.\S+/.test(email), [email]);
  const pwdValid = useMemo(() => /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password), [password]);
  const confirmValid = useMemo(() => confirmPwd === password && confirmPwd.length > 0, [confirmPwd, password]);
  const formValid = emailValid && pwdValid && confirmValid;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formValid) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    alert("Registro ficticio completado. Conecta tu API real aquí.");
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <InputField
        id="email"
        type="email"
        icon="mail"
        placeholder="Correo electrónico"
        value={email}
        onChange={setEmail}
        valid={emailValid}
        errorMessage="Ingresa un correo válido."
      />
      <InputField
        id="password"
        icon="lock"
        placeholder="Contraseña"
        value={password}
        onChange={setPassword}
        showToggle
        showPwd={showPwd}
        onToggleShowPwd={() => setShowPwd((s) => !s)}
        valid={pwdValid}
        errorMessage="Debe tener 8+ caracteres e incluir al menos un número."
      />
      <InputField
        id="confirm-password"
        icon="lock"
        placeholder="Confirmar contraseña"
        value={confirmPwd}
        onChange={setConfirmPwd}
        showToggle
        showPwd={showConfirmPwd}
        onToggleShowPwd={() => setShowConfirmPwd((s) => !s)}
        valid={confirmValid}
        errorMessage="Las contraseñas no coinciden."
      />
      <button
        type="submit"
        disabled={!formValid || submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-medium shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed bg-emerald-600 text-white hover:bg-emerald-500"
      >
        {submitting ? <><Loader2 className="size-4 animate-spin" /> Creando cuenta...</> : "Registrarse"}
      </button>
      <p className="text-center text-sm text-slate-600">
        ¿Ya tienes cuenta?{" "}
        <button
          type="button"
          onClick={onSwitchMode}
          className="font-medium text-slate-900 hover:underline"
        >
          Inicia sesión
        </button>
      </p>
    </form>
  );
}
