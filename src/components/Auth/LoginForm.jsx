import { useEffect, useMemo, useState } from "react";
import InputField from "./InputField";
import { Loader2 } from "lucide-react";

export default function LoginForm({ onForgotPassword }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPwd, setShowPwd] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Carga email guardado
  useEffect(() => {
    const saved = localStorage.getItem("savedEmail");
    if (saved) setEmail(saved);
  }, []);

  // Validaciones
  const emailValid = useMemo(() => /\S+@\S+\.\S+/.test(email), [email]);
  const pwdValid   = useMemo(() => /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password), [password]);
  const formValid  = emailValid && pwdValid;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formValid) return;
    setSubmitting(true);

    // Simula petición
    await new Promise((r) => setTimeout(r, 900));

    if (remember) localStorage.setItem("savedEmail", email);
    alert("Sesión iniciada. Conectar la API real");
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 space-y-4">
      <InputField
        id="email"
        label="Correo electrónico"
        type="email"
        icon="mail"
        placeholder="tucorreo@ejemplo.com"
        value={email}
        onChange={setEmail}
        valid={emailValid}
        errorMessage="Ingresa un correo válido."
        autoComplete="email"
      />

      <InputField
        id="password"
        label="Contraseña"
        icon="lock"
        placeholder="Mínimo 8 caracteres y un número"
        value={password}
        onChange={setPassword}
        valid={pwdValid}
        errorMessage="Debe tener 8+ caracteres e incluir al menos un número."
        showToggle
        showPwd={showPwd}
        onToggleShowPwd={() => setShowPwd((s) => !s)}
        autoComplete="current-password"
      />

      <div className="flex items-center justify-between pt-1">
        <label className="flex items-center gap-2 text-sm text-slate-700 select-none">
          <input
            type="checkbox"
            className="size-4 accent-slate-800"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Recuérdame
        </label>

        <button
          type="button"
          className="text-sm text-slate-600 hover:underline"
          onClick={onForgotPassword}
        >
          ¿Olvidaste tu contraseña?
        </button>
      </div>

      <button
        type="submit"
        disabled={!formValid || submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-medium shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed bg-slate-900 text-white hover:bg-slate-800"
      >
        {submitting ? (<><Loader2 className="size-4 animate-spin" /> Procesando...</>) : "Entrar"}
      </button>

      
    </form>
  );
}
