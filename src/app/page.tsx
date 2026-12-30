import MaxWidthWrapper from "@/components/max-width-wrapper";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  CheckCircle,
  FileText,
  MessageSquare,
  Zap,
  Shield,
  Clock,
  Upload,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { maxPdfSizeLabel } from "@/app-config";

export default async function Home() {
  return (
    <>
      <MaxWidthWrapper className="mb-12 mt-28 sm:mt-40 flex flex-col items-center justify-center text-center">
        <div className="mx-auto mb-8 flex max-w-fit items-center justify-center space-x-2 overflow-hidden rounded-full border border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 px-7 py-2 shadow-md backdrop-blur transition-all hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-lg">
          <Badge
            variant="secondary"
            className="bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 border-0"
          >
            Personal project
          </Badge>
          <div className="text-sm font-semibold text-blue-700 dark:text-blue-300">
            Upload a PDF and ask questions about it
          </div>
        </div>

        <h1 className="max-w-5xl text-5xl font-bold md:text-6xl lg:text-7xl text-gray-900 dark:text-white mb-6">
          Transform your{" "}
          <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            documents
          </span>{" "}
          into intelligent conversations
        </h1>

        <p className="mt-5 max-w-prose text-xl text-gray-700 dark:text-gray-300 sm:text-xl mb-8">
          Upload a PDF and chat with it using Groq. Ask questions, request a
          summary, and get answers grounded in the document text.
        </p>

        <div className="flex flex-wrap justify-center items-center gap-8 mb-10 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center space-x-2">
            <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <span>PDF uploads up to {maxPdfSizeLabel}</span>
          </div>
          <div className="flex items-center space-x-2">
            <MessageSquare className="h-4 w-4 text-green-600 dark:text-green-400" />
            <span>Chat with your own documents</span>
          </div>
          <div className="flex items-center space-x-2">
            <Shield className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <span>Files stay tied to your account</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Link
            className={buttonVariants({
              size: "lg",
              className:
                "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all",
            })}
            href="/dashboard"
          >
            Open the dashboard
            <ArrowRight size={20} className="ml-2" />
          </Link>
          <Link
            href="/sign-up"
            className={buttonVariants({
              size: "lg",
              variant: "outline",
              className: "px-8 py-4 text-lg font-semibold",
            })}
          >
            Create an account
          </Link>
        </div>

        <div className="mt-8 text-xs text-gray-500 dark:text-gray-400">
          <span>✓ Sign in required</span>
          <span className="mx-3">•</span>
          <span>✓ PDF files only</span>
          <span className="mx-3">•</span>
          <span>✓ {maxPdfSizeLabel} upload limit</span>
        </div>
      </MaxWidthWrapper>

      <div>
        <div className="relative isolate">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          >
            <div
              style={{
                clipPath:
                  "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
              }}
              className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 dark:opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            />
          </div>

          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mt-16 flow-root sm:mt-24">
              <div className="-m-2 rounded-xl bg-gray-900/5 dark:bg-white/5 p-2 ring-1 ring-inset ring-gray-900/10 dark:ring-white/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                <Image
                  src="/dashboard-preview.jpg"
                  alt="Fable dashboard showing AI chat interface with PDF document"
                  width={1364}
                  height={866}
                  quality={100}
                  className="rounded-md bg-white dark:bg-gray-800 p-2 sm:p-8 md:p-20 shadow-2xl ring-1 ring-gray-900/10 dark:ring-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mb-32 mt-32 max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge className="mb-4 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/50 dark:to-indigo-900/50 text-blue-700 dark:text-blue-300 border-0">
            <Zap className="w-3 h-3 mr-1" />
            Powered by Groq
          </Badge>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent sm:text-5xl">
            What Fable can do today
          </h2>
          <p className="mt-4 text-xl text-gray-700 dark:text-gray-300">
            A personal Next.js app for uploading PDFs and chatting with them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: (
                <MessageSquare className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              ),
              title: "Document chat",
              description:
                "Ask questions about an uploaded PDF and get answers from the extracted document text.",
              gradient: "from-blue-500 to-cyan-500",
            },
            {
              icon: (
                <Zap className="h-8 w-8 text-purple-600 dark:text-purple-400" />
              ),
              title: "Summaries and follow-ups",
              description:
                "Request a summary or continue the conversation in the same document thread.",
              gradient: "from-purple-500 to-pink-500",
            },
            {
              icon: (
                <Shield className="h-8 w-8 text-green-600 dark:text-green-400" />
              ),
              title: "Account-scoped files",
              description:
                "Uploaded PDFs, messages, and conversations are limited to the signed-in user who owns them.",
              gradient: "from-green-500 to-emerald-500",
            },
            {
              icon: (
                <Upload className="h-8 w-8 text-orange-600 dark:text-orange-400" />
              ),
              title: "PDF upload",
              description: `Upload one PDF at a time, up to ${maxPdfSizeLabel}. Other document formats are not supported.`,
              gradient: "from-orange-500 to-red-500",
            },
            {
              icon: (
                <FileText className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
              ),
              title: "Dashboard",
              description:
                "Sign in to see your documents, open a file, and delete files you no longer need.",
              gradient: "from-indigo-500 to-purple-500",
            },
            {
              icon: (
                <Clock className="h-8 w-8 text-teal-600 dark:text-teal-400" />
              ),
              title: "Personal project",
              description:
                "Fable is a personal project. Paid subscriptions and team collaboration are unfinished.",
              gradient: "from-teal-500 to-blue-500",
            },
          ].map((feature, index) => (
            <Card
              key={index}
              className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm"
            >
              <CardContent className="p-8">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} bg-opacity-10 dark:bg-opacity-20 flex items-center justify-center mb-4`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-50 via-white to-indigo-50 dark:from-blue-950/20 dark:via-gray-900 dark:to-indigo-950/20 py-24">
        <MaxWidthWrapper>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl mb-4">
              Built for reading and asking questions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              The current app focuses on one workflow: upload a PDF, wait for
              processing, then chat with that file.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Upload",
                description: `Choose a PDF up to ${maxPdfSizeLabel}. The file is stored for your account and processed for search.`,
              },
              {
                title: "Ask",
                description:
                  "Open the document and ask a question. Fable retrieves relevant passages and sends them to Groq.",
              },
              {
                title: "Review",
                description:
                  "Read the PDF beside the chat, then continue with follow-up questions in the same conversation.",
              },
            ].map((item) => (
              <Card
                key={item.title}
                className="border-0 shadow-lg bg-white dark:bg-gray-800"
              >
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </MaxWidthWrapper>
      </div>

      <div className="mx-auto mb-32 mt-32 max-w-5xl sm:mt-56">
        <div className="mb-12 px-6 lg:px-6">
          <div className="mx-auto max-w-2xl sm:text-center">
            <Badge className="mb-4 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/50 dark:to-emerald-900/50 text-green-700 dark:text-green-300 border-0">
              <CheckCircle className="w-3 h-3 mr-1" />
              Simple Process
            </Badge>
            <h2 className="mt-2 text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl">
              Start chatting with your documents
            </h2>
            <p className="mt-4 text-xl text-gray-700 dark:text-gray-300">
              Create an account, upload a PDF, and ask questions about that
              file.
            </p>
          </div>
        </div>

        <ol className="my-8 space-y-4 pt-8 md:flex md:space-x-12 md:space-y-0">
          <li className="md:flex-1">
            <div className="flex flex-col space-y-2 border-l-4 border-blue-300 dark:border-blue-700 py-2 pl-4 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pt-4">
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                Step 1
              </span>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">
                Create your account
              </span>
              <p className="mt-4 text-gray-700 dark:text-gray-300">
                Sign up with email, Google, or GitHub, then open the dashboard.
              </p>
            </div>
          </li>
          <li className="md:flex-1">
            <div className="flex flex-col space-y-2 border-l-4 border-green-300 dark:border-green-700 py-2 pl-4 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pt-4">
              <span className="text-sm font-medium text-green-700 dark:text-green-300">
                Step 2
              </span>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">
                Upload your document
              </span>
              <p className="mt-4 text-gray-700 dark:text-gray-300">
                Drag and drop a PDF up to {maxPdfSizeLabel}. Fable extracts the
                text and indexes it for later questions.
              </p>
            </div>
          </li>
          <li className="md:flex-1">
            <div className="flex flex-col space-y-2 border-l-4 border-purple-300 dark:border-purple-700 py-2 pl-4 md:border-l-0 md:border-t-2 md:pb-0 md:pl-0 md:pt-4">
              <span className="text-sm font-medium text-purple-700 dark:text-purple-300">
                Step 3
              </span>
              <span className="text-xl font-semibold text-gray-900 dark:text-white">
                Start the conversation
              </span>
              <p className="mt-4 text-gray-700 dark:text-gray-300">
                Ask questions or request a summary. Answers use the uploaded
                document and the current conversation.
              </p>
            </div>
          </li>
        </ol>

        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="mt-16 flow-root sm:mt-24">
            <div className="-m-2 rounded-xl bg-gray-900/5 dark:bg-white/5 p-2 ring-1 ring-inset ring-gray-900/10 dark:ring-white/10 lg:-m-4 lg:rounded-2xl lg:p-4">
              <Image
                src="/file-upload-preview.jpg"
                alt="File upload interface showing drag and drop functionality"
                width={1419}
                height={732}
                quality={100}
                className="rounded-md bg-white dark:bg-gray-800 p-2 sm:p-8 md:p-20 shadow-2xl ring-1 ring-gray-900/10 dark:ring-white/10"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-950/20 py-24">
        <MaxWidthWrapper>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl mb-4">
              Current availability
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Fable currently runs as a personal project. Paid plans are not
              finished.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <Card className="border-2 border-blue-500 dark:border-blue-400 bg-white dark:bg-gray-800">
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                    Available now
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Sign in, upload PDFs up to {maxPdfSizeLabel}, and chat with
                    your own files.
                  </p>
                  <Link
                    href="/sign-up"
                    className={buttonVariants({
                      className: "w-full bg-blue-600 hover:bg-blue-700",
                    })}
                  >
                    Get started
                  </Link>
                </CardContent>
              </Card>

              <Card className="border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                    Not finished
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Subscriptions, team collaboration, and extra document
                    formats are not available.
                  </p>
                  <Link
                    href="/pricing"
                    className={buttonVariants({
                      variant: "outline",
                      className:
                        "w-full dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700",
                    })}
                  >
                    View pricing notes
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </MaxWidthWrapper>
      </div>

      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 py-24">
        <MaxWidthWrapper>
          <div className="text-center text-white">
            <h2 className="text-4xl font-bold sm:text-5xl mb-6">
              Try the current PDF chat workflow
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Create an account, upload a PDF, and ask questions about that
              document.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <Link
                href="/dashboard"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "bg-blue-600 text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all",
                })}
              >
                Open the dashboard
                <ArrowRight size={20} className="ml-2" />
              </Link>
              <Link
                href="/help-center"
                className={buttonVariants({
                  size: "lg",
                  variant: "outline",
                  className:
                    "border-white text-blue-600 hover:bg-white hover:text-blue-600 px-8 py-4 text-lg font-semibold transition-all",
                })}
              >
                Read the help center
              </Link>
            </div>
          </div>
        </MaxWidthWrapper>
      </div>
    </>
  );
}
