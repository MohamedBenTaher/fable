import { LucideProps, User } from "lucide-react";
import { FableMark } from "@/components/logo";

export const Icons = {
  user: User,
  logo: (props: LucideProps) => (
    <FableMark className={props.className} title="Fable" />
  ),
};
