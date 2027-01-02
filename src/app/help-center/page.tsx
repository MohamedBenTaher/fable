import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HelpFaq } from "@/components/help-faq";
import { FileText, MessageSquare, Settings, CreditCard, Shield } from "lucide-react";
import Link from "next/link";

const categories = [
  {
    title: "Getting Started",
    description: "Upload a PDF and open it to start a conversation.",
    icon: FileText,
    links: [
      { href: "/dashboard", label: "How to upload your first document" },
      { href: "#ai-responses", label: "Understanding AI responses" },
      { href: "#formats", label: "Supported file formats" },
    ],
  },
  {
    title: "Using AI Chat",
    description: "Ask questions about the document you uploaded.",
    icon: MessageSquare,
    links: [
      { href: "#asking", label: "Best practices for asking questions" },
      { href: "#limitations", label: "Understanding AI limitations" },
      { href: "/dashboard", label: "Open a document to chat" },
    ],
  },
  {
    title: "Billing & Plans",
    description: "The working product is the free PDF chat workflow.",
    icon: CreditCard,
    links: [
      { href: "/pricing", label: "See the current plan" },
      { href: "#billing", label: "Paid plans and billing" },
      { href: "/support", label: "Ask about billing" },
    ],
  },
  {
    title: "Account Settings",
    description: "Update your profile or recover access to your account.",
    icon: Settings,
    links: [
      { href: "/profile", label: "Update profile information" },
      { href: "/sign-in/forgot-password", label: "Change password" },
      { href: "/profile", label: "Account details" },
    ],
  },
  {
    title: "Security & Privacy",
    description: "Read how documents are stored and who can access them.",
    icon: Shield,
    links: [
      { href: "/security", label: "How documents are stored" },
      { href: "/privacy-policy", label: "Privacy policy" },
      { href: "#security", label: "How secure is my data?" },
    ],
  },
];

export default function HelpCenterPage() {
  return (
    <MaxWidthWrapper className="py-16">
      <div className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-semibold tracking-tight text-foreground">
          Help Center
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          Find answers for uploading a PDF, chatting with that file, and
          managing your account.
        </p>
      </div>

      <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <Card
              key={category.title}
              className="transition-shadow duration-150 hover:shadow-raised-hover"
            >
              <CardHeader>
                <Icon className="mb-2 h-8 w-8 text-foreground" />
                <CardTitle className="text-lg text-foreground">
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-muted-foreground">{category.description}</p>
                <div className="space-y-2">
                  {category.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="block text-sm text-foreground hover:underline"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="mb-16">
        <h2 className="mb-8 text-center text-2xl font-semibold tracking-tight text-foreground">
          Frequently Asked Questions
        </h2>
        <HelpFaq />
      </div>

      <Card className="px-6 py-10 text-center">
        <h3 className="mb-3 text-xl font-semibold tracking-tight text-foreground">
          Still need help?
        </h3>
        <p className="mb-6 text-muted-foreground">
          Open a GitHub issue if you still need help with setup or a bug.
        </p>
        <Button asChild>
          <Link href="/support">Get help</Link>
        </Button>
      </Card>
    </MaxWidthWrapper>
  );
}
