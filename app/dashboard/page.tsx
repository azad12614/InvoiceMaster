import { redirect } from "next/navigation";
import { auth, signOut } from "../utils/auth";
import { requireUser } from "../utils/hooks";

export default async function DashboardRoute() {
  const session = await requireUser();
  return (
    <>
      <div>
        <h1>hello dashboard children</h1>
      </div>
    </>
  );
}
