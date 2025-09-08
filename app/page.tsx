import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Hello main page</h1>
      <Link href={"/login"}>login</Link>
    </div>
  );
}
