import { Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function InputField({
  id,
  label,
  type = "text",
  icon,                     // "mail" | "lock" | undefined
  value,
  onChange,
  placeholder = "",
  valid = true,
  errorMessage = "",
  showToggle = false,       // para mostrar/ocultar contraseña
  showPwd = false,
  onToggleShowPwd,
  autoComplete,
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}

      <div
        className={[
          "flex items-center gap-2 border rounded-xl px-3 py-2 bg-white",
          value?.length > 0 ? (valid ? "border-emerald-300" : "border-rose-300") : "border-slate-200",
        ].join(" ")}
      >
        {icon === "mail" && <Mail className="size-4 text-slate-500" />}
        {icon === "lock" && <Lock className="size-4 text-slate-500" />}

        <input
          id={id}
          type={showToggle ? (showPwd ? "text" : "password") : type}
          className="w-full outline-none placeholder:text-slate-400 text-slate-800"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          required
        />

        {showToggle && (
          <button
            type="button"
            onClick={onToggleShowPwd}
            className="p-1 rounded hover:bg-slate-100"
            aria-label={showPwd ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {showPwd ? <EyeOff className="size-4 text-slate-500" /> : <Eye className="size-4 text-slate-500" />}
          </button>
        )}
      </div>

      {value?.length > 0 && !valid && (
        <p className="text-xs text-rose-600">{errorMessage}</p>
      )}
    </div>
  );
}
