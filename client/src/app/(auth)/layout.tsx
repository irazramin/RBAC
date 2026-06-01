import Link from "next/link";

import { siteConfig } from "@/config/site";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="grid min-h-dvh bg-background lg:grid-cols-[0.9fr_1.1fr]">
      <section className="hidden border-r border-border bg-muted/40 p-8 lg:flex lg:flex-col lg:justify-between">
        <Link href="/" className="text-sm font-semibold text-foreground">
          {siteConfig.name}
        </Link>
        <div className="max-w-md">
          <p className="text-3xl font-semibold tracking-normal text-foreground">
            Ship access reviews without slowing the team down.
          </p>
          <p className="mt-4 text-muted-foreground">
            Centralize approvals, policies, and audit trails in one calm workspace.
          </p>
        </div>
        <p className="text-sm text-muted-foreground">Secure by default.</p>
      </section>
      <section className="flex min-h-dvh items-center justify-center p-4 sm:p-6">
        {children}
      </section>
    </main>
  );
}
