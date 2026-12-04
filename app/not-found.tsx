import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="on-dark flex min-h-[90svh] items-center bg-night text-ivory">
      <div className="container-luxe pt-24 text-center">
        <h1 className="display">
          Not <span className="text-tan italic">found.</span>
        </h1>
        <p className="lead mx-auto mt-8 max-w-md text-ivory/75">The page you are looking for has moved or no longer exists.</p>
        <Link href="/" className={buttonVariants({ variant: "light", size: "lg", className: "mt-12" })}>
          Return home
        </Link>
      </div>
    </section>
  );
}
