import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import AuthCard from "../components/auth/AuthCard";
import AuthForm from "../components/auth/AuthForm";
import { useAuth } from "../contexts/AuthContext";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  return (
    <AuthLayout>
      <AuthCard>
        <AuthForm
          mode="register"
          onSubmit={async ({ email, password }) => {
            await register(email, password);
            navigate("/todos");
          }}
        />
      </AuthCard>
    </AuthLayout>
  );
}
