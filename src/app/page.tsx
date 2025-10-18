import { requireAuth } from "@/lib/auth-utils";
import { caller } from "@/trpc/server";
import Logout from "./Logout";

const Home = async () => {
  await requireAuth();
  const data = await requireAuth();
  const users = await caller.getUsers();

  return (
    <div className="h-screen flex flex-col   justify-center items-center">
      Require Auth
      {data.user.name}
      <div className="flex flex-col">{JSON.stringify(users, null, 2)}</div>
      <Logout />
    </div>
  );
};

export default Home;
