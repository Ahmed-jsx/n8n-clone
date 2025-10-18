import Image from "next/image";
import Link from "next/link";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex bg-muted items-center justify-center h-svh gap-6 p-6 md:p-12">
      <div className="flex w-full max-w-sm gap-6 flex-col">
        <Link className="flex items-center justify-center " href={"/"}>
          <Image src={"/logo.svg"} alt="logo" width={100} height={100} />
        </Link>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
