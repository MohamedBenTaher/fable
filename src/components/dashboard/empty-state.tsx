import { FableMark } from "@/components/logo";

const EmptyState: React.FC = () => (
  <div className="flex min-h-[22rem] flex-col items-start justify-center rounded-lg bg-card px-6 py-12 shadow-raised sm:px-10">
    <FableMark className="mb-6 h-10 w-10 text-foreground" />
    <h2 className="text-xl font-semibold tracking-tight">No documents yet</h2>
    <p className="mt-2 max-w-md text-muted-foreground">
      Upload a PDF to start a conversation with that file. Use the upload button
      above.
    </p>
  </div>
);

export default EmptyState;
