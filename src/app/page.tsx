import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>This is the Home page</h1>
      <Link href={'/sign-up'}>
        <Button >
          Sign up
        </Button>
      </Link>

    </div>
  );
}
