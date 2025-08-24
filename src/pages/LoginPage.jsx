import LoginForm from "../components/Auth/LoginForm";
import { Link } from "react-router-dom";

export default function LoginPage() {
  const handleForgot = () => {
    alert("Recuperación de contraseña.");
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md backdrop-blur-sm bg-white/80 border border-slate-200 rounded-2xl shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-800">Inicia sesión</h1>
            <div className="text-sm text-slate-500">React + Tailwind</div>
          </div>
        </div>
        <p className="text-center mt-4 text-sm">
        ¿No tienes cuenta?{" "}
        <Link
            to="/register"
            className="text-blue-600 hover:underline"
        >
            Regístrate aquí
        </Link>
        </p>


        <LoginForm onForgotPassword={handleForgot} />

        <p className="text-center text-xs text-slate-500 pb-6">
          &copy; Sistema de reservas de cine. Todos los derechos reservados.
        </p>
      </div>
    </div>
  );
}
