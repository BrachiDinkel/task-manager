import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import AuthCard from "../components/auth/AuthCard";
import AuthForm from "../components/auth/AuthForm";
import { useAuth } from "../contexts/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <AuthCard>
        <AuthForm
          mode="login"
          onSubmit={async ({ email, password }) => {
            await login(email, password);
            navigate("/todos");
          }}
        />
      </AuthCard>
    </AuthLayout>
  );
}
