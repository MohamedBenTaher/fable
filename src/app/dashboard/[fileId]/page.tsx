import { DocumentWorkspace } from "@/components/document-workspace";
import { getFile } from "@/data-access/files";
import { getCurrentUser } from "@/lib/session";
import { notFound, redirect } from "next/navigation";
import React from "react";

interface PageProps {
  params: {
    fileId: string;
  };
}

async function Page({ params }: PageProps) {
  const { fileId } = params;
  const user = await getCurrentUser();

  if (!user || !user.id) {
    redirect("/sign-in");
  }

  const file = await getFile(Number(fileId), user.id);
  if (!file) {
    notFound();
  }

  return <DocumentWorkspace file={file} />;
}

export default Page;
