import { FableMark } from "@/components/logo";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const EmptyState: React.FC = () => (
  <Card className="flex min-h-[22rem] flex-col justify-center">
    <CardHeader className="items-start px-6 py-12 sm:px-10">
      <FableMark className="mb-4 h-10 w-10 text-foreground" />
      <CardTitle>No documents yet</CardTitle>
      <CardDescription className="max-w-md text-base">
        Upload a PDF to start a conversation with that file. Use the upload
        button above.
      </CardDescription>
    </CardHeader>
  </Card>
);

export default EmptyState;
