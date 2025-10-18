import { LoginForm } from "@/features/auth/components/LoginForm";
import { requireUnauth } from "@/lib/auth-utils";
import Image from "next/image";
import Link from "next/link";

const LoginPage = async () => {
  await requireUnauth();
  return <LoginForm />;
};

export default LoginPage;
