import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/session";

const freeFeatures = [
  "Upload one PDF at a time, up to 4MB",
  "Ask questions about that file",
  "Keep conversations on your account",
];

export default async function PricingPage() {
  const user = await getCurrentUser();

  return (
    <MaxWidthWrapper className="py-16">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <Badge className="mb-4 bg-secondary text-secondary-foreground">
          Current plan
        </Badge>
        <h1 className="mb-4 text-4xl font-semibold tracking-tight text-foreground">
          Free while paid plans are unfinished
        </h1>
        <p className="text-lg text-muted-foreground">
          Fable is a personal project. The working path is sign in, upload a
          PDF, and chat with that file. There is no checkout yet.
        </p>
      </div>

      <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
        <Card className="shadow-raised">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold">Free</CardTitle>
            <p className="text-muted-foreground">
              The plan available in the current app.
            </p>
            <p className="pt-4 text-4xl font-semibold tabular-nums">$0</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <ul className="space-y-3">
              {freeFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Button asChild className="w-full">
              <Link href={user ? "/dashboard" : "/sign-up"}>
                {user ? "Open the dashboard" : "Create an account"}
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-semibold">Paid plans</CardTitle>
            <p className="text-muted-foreground">
              Pro and Enterprise are unfinished. Checkout, upgrades, and
              invoices are not available.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm text-muted-foreground">
              Questions can go to GitHub issues. The help center also covers
              the current limits.
            </p>
            <Button asChild variant="outline" className="w-full">
              <Link href="/help-center#billing">Read the billing FAQ</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </MaxWidthWrapper>
  );
}
