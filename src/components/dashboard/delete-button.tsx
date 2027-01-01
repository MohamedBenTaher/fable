"use client";

import React, { useState } from "react";
import { Loader2, Trash } from "lucide-react";
import { Button } from "../ui/button";

interface DeleteButtonProps {
  fileId: number;
  onDeleteSuccess: () => void;
}

const DeleteButton: React.FC<DeleteButtonProps> = ({
  fileId,
  onDeleteSuccess,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const handleDelete = async () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }

    setIsDeleting(true);
    try {
      const response = await fetch("/api/files", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fileId }),
      });
      if (!response.ok) {
        throw new Error("Failed to delete file");
      }
      onDeleteSuccess();
    } catch (error) {
      console.error("Failed to delete file:", error);
    } finally {
      setIsDeleting(false);
      setConfirming(false);
    }
  };

  return (
    <Button
      onClick={handleDelete}
      size="sm"
      className="w-full justify-start"
      variant="ghost"
      disabled={isDeleting}
    >
      {isDeleting ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin motion-reduce:animate-none" />
      ) : (
        <Trash className="mr-2 h-4 w-4" />
      )}
      {confirming ? "Confirm delete" : "Delete"}
    </Button>
  );
};

export default DeleteButton;
