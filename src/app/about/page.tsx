import MaxWidthWrapper from "@/components/max-width-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Target,
  Lightbulb,
  Heart,
  Award,
  Globe,
  Zap,
  Shield,
  MessageSquare,
} from "lucide-react";

import Link from "next/link";

export default function AboutPage() {
  return (
    <MaxWidthWrapper className="py-24">
      {/* Hero Section */}
      <div className="text-center mb-20">
        <Badge className="mb-6 bg-secondary text-secondary-foreground border-0">
          <Heart className="w-3 h-3 mr-1" />
          Our Story
        </Badge>
        <h1 className="mb-6 text-5xl font-semibold tracking-tight text-foreground">
          Making documents easier to question
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          We believe that every document contains valuable insights waiting to
          be discovered. Fable transforms static documents into dynamic,
          interactive conversations through the power of AI.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <Card className="bg-card">
          <CardHeader>
            <Target className="h-10 w-10 text-foreground mb-4" />
            <CardTitle className="text-2xl text-foreground">
              Our Mission
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground leading-relaxed">
              To democratize access to information by making document analysis
              as simple as having a conversation. We&apos;re building AI tools that
              understand context, extract insights, and help people make better
              decisions faster.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader>
            <Lightbulb className="h-10 w-10 text-foreground mb-4" />
            <CardTitle className="text-2xl text-foreground">
              Our Vision
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground leading-relaxed">
              A world where knowledge is instantly accessible and actionable.
              Where researchers, students, and professionals can focus on
              insights rather than searching through documents.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Key Features */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            What Makes Fable Different
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We&apos;ve reimagined how people interact with documents, making AI
            accessible and intuitive for everyone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="bg-card text-center transition-shadow duration-150 hover:shadow-raised-hover">
            <CardContent className="p-8">
              <MessageSquare className="h-12 w-12 text-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Conversational AI
              </h3>
              <p className="text-muted-foreground">
                Ask questions in natural language and get instant, contextual
                answers from your documents.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card text-center transition-shadow duration-150 hover:shadow-raised-hover">
            <CardContent className="p-8">
              <Shield className="h-12 w-12 text-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Privacy First
              </h3>
              <p className="text-muted-foreground">
                Your documents are encrypted and never used to train our models.
                Your data stays yours.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card text-center transition-shadow duration-150 hover:shadow-raised-hover">
            <CardContent className="p-8">
              <Zap className="h-12 w-12 text-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-3">
                Lightning Fast
              </h3>
              <p className="text-muted-foreground">
                Get insights in seconds, not hours. Our AI processes documents
                instantly for immediate analysis.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Team Section */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Meet the Team
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We&apos;re a passionate team of engineers, designers, and researchers
            united by our mission to make AI accessible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            {
              name: "Moahmed Ben Taher",
              role: "CEO & Co-founder",
              bio: "Senior AI Software Engineer with 10+ years in machine learning and document processing.",
              image: "/team/alex.jpg",
            },

            {
              name: "Marcus Rodriguez",
              role: "Head of Product",
              bio: "Product designer turned PM with a focus on making complex technology simple and intuitive.",
              image: "/team/marcus.jpg",
            },
          ].map((member, index) => (
            <Card
              key={index}
              className="text-center bg-card border-border"
            >
              <CardContent className="p-8">
                <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary text-2xl font-semibold text-primary-foreground">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {member.name}
                </h3>
                <p className="text-foreground font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-muted-foreground text-sm">
                  {member.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Values */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Our Values
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The principles that guide everything we do at Fable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: (
                <Users className="h-8 w-8 text-foreground" />
              ),
              title: "User-Centric",
              description:
                "Every feature we build starts with understanding our users&apos; needs.",
            },
            {
              icon: (
                <Shield className="h-8 w-8 text-foreground" />
              ),
              title: "Privacy First",
              description:
                "We believe privacy is a fundamental right, not a luxury.",
            },
            {
              icon: (
                <Award className="h-8 w-8 text-foreground" />
              ),
              title: "Excellence",
              description:
                "We strive for the highest quality in everything we deliver.",
            },
            {
              icon: (
                <Globe className="h-8 w-8 text-foreground" />
              ),
              title: "Accessibility",
              description:
                "AI should be accessible to everyone, regardless of technical expertise.",
            },
          ].map((value, index) => (
            <Card
              key={index}
              className="text-center bg-card border-border"
            >
              <CardContent className="p-6">
                <div className="mb-4">{value.icon}</div>
                <h3 className="font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="mb-20">
        <Card>
          <CardContent className="p-12">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground mb-4">
              A personal project
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Fable is a working app for uploading PDFs and chatting with them.
              Paid plans, teams, and extra file types are unfinished.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Join Us CTA */}
      <div className="rounded-lg bg-muted p-12 text-center">
        <h2 className="text-3xl font-bold text-foreground mb-4">
          Join Our Journey
        </h2>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          We&apos;re always looking for talented people who share our passion for
          making AI accessible and useful for everyone.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/pricing"
            className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground hover:bg-primary/90 font-medium rounded-lg transition-colors"
          >
            Try Fable Today
          </Link>
          <Link
            href="/help-center"
            className="inline-flex items-center px-6 py-3 border border-border text-foreground hover:bg-accent font-medium rounded-lg transition-colors"
          >
            Learn More
          </Link>
        </div>
      </div>
    </MaxWidthWrapper>
  );
}
