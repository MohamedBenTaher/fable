import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Search,
  FileText,
  MessageSquare,
  Settings,
  CreditCard,
  Users,
  Shield,
} from "lucide-react";
import Link from "next/link";

export default function HelpCenterPage() {
  return (
    <MaxWidthWrapper className="py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-foreground mb-4">
          Help Center
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Find answers to frequently asked questions and learn how to get the
          most out of Fable.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground dark:text-muted-foreground h-5 w-5" />
          <Input
            placeholder="Search for help..."
            className="pl-10 pr-4 py-3 bg-card border-border text-foreground placeholder:text-muted-foreground dark:placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <Card className="hover:shadow-lg dark:hover:shadow-gray-700/20 transition-shadow cursor-pointer bg-card border-border">
          <CardHeader>
            <FileText className="h-8 w-8 text-foreground mb-2" />
            <CardTitle className="text-lg text-foreground">
              Getting Started
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Learn the basics of uploading documents and starting
              conversations.
            </p>
            <div className="space-y-2">
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                How to upload your first document
              </Link>
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Understanding AI responses
              </Link>
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Supported file formats
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg dark:hover:shadow-gray-700/20 transition-shadow cursor-pointer bg-card border-border">
          <CardHeader>
            <MessageSquare className="h-8 w-8 text-foreground mb-2" />
            <CardTitle className="text-lg text-foreground">
              Using AI Chat
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Maximize your AI conversations and get better insights.
            </p>
            <div className="space-y-2">
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Best practices for asking questions
              </Link>
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Export and share conversations
              </Link>
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Understanding AI limitations
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg dark:hover:shadow-gray-700/20 transition-shadow cursor-pointer bg-card border-border">
          <CardHeader>
            <CreditCard className="h-8 w-8 text-foreground mb-2" />
            <CardTitle className="text-lg text-foreground">
              Billing & Plans
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Manage your subscription and understand pricing.
            </p>
            <div className="space-y-2">
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Upgrade or downgrade plans
              </Link>
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Payment methods and billing
              </Link>
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Cancel your subscription
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg dark:hover:shadow-gray-700/20 transition-shadow cursor-pointer bg-card border-border">
          <CardHeader>
            <Settings className="h-8 w-8 text-foreground mb-2" />
            <CardTitle className="text-lg text-foreground">
              Account Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Customize your account and manage preferences.
            </p>
            <div className="space-y-2">
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Update profile information
              </Link>
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Change password
              </Link>
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Notification settings
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg dark:hover:shadow-gray-700/20 transition-shadow cursor-pointer bg-card border-border">
          <CardHeader>
            <Users className="h-8 w-8 text-teal-600 dark:text-teal-400 mb-2" />
            <CardTitle className="text-lg text-foreground">
              Team Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Collaborate with your team and share documents.
            </p>
            <div className="space-y-2">
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Invite team members
              </Link>
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Share documents and conversations
              </Link>
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Manage team permissions
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg dark:hover:shadow-gray-700/20 transition-shadow cursor-pointer bg-card border-border">
          <CardHeader>
            <Shield className="h-8 w-8 text-red-600 dark:text-red-400 mb-2" />
            <CardTitle className="text-lg text-foreground">
              Security & Privacy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Learn about data protection and security measures.
            </p>
            <div className="space-y-2">
              <Link
                href="/security"
                className="block text-sm text-foreground hover:underline"
              >
                Data encryption and storage
              </Link>
              <Link
                href="/privacy-policy"
                className="block text-sm text-foreground hover:underline"
              >
                Privacy policy
              </Link>
              <Link
                href="#"
                className="block text-sm text-foreground hover:underline"
              >
                Two-factor authentication
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* FAQ Section */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-foreground mb-8 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6 max-w-3xl mx-auto">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">
                What file formats are supported?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Fable currently supports PDF files only. Word documents,
                PowerPoint presentations, and text files are not supported.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">
                How secure is my data?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Your documents are encrypted in transit and at rest. We use
                enterprise-grade security measures and never use your content to
                train our AI models. Learn more on our{" "}
                <Link
                  href="/security"
                  className="text-foreground hover:underline"
                >
                  security page
                </Link>
                .
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">
                Can I cancel my subscription anytime?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Paid subscriptions are unfinished in this personal project, so
                there is no active billing flow to cancel yet.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-lg text-foreground">
                Is there a limit on document size?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                PDF uploads are limited to 4MB. Larger files are rejected by
                the upload handler.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Contact Support */}
      <div className="text-center bg-muted p-8 rounded-lg border border-border">
        <h3 className="text-xl font-bold text-foreground mb-4">
          Still need help?
        </h3>
        <p className="text-muted-foreground mb-6">
          Open a GitHub issue if you still need help with setup or a bug.
        </p>
        <Link
          href="/support"
          className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 font-medium rounded-lg transition-colors"
        >
          Get help
        </Link>
      </div>
    </MaxWidthWrapper>
  );
}
