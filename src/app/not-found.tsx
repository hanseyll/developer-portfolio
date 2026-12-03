import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start gap-6 py-32">
      <span className="font-mono text-[13px] text-fg-3">404</span>
      <h1 className="font-display text-[56px] leading-none tracking-[-0.02em]">This page does not exist.</h1>
      <p className="max-w-[52ch] text-[17px] text-fg-2">
        The address may be mistyped, or the page moved. The projects and the contact details are on the home page.
      </p>
      <Link href="/" className="inline-flex min-h-11 items-center rounded-md bg-fg px-4 text-[15px] font-medium text-bg">
        Go to the home page
      </Link>
    </Container>
  );
}
