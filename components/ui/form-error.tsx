import { CircleAlert } from "lucide-react";

interface FormErrorProps {
  message?: string | null;
}

export function FormError({ message }: FormErrorProps) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-md border border-danger/20 bg-danger/5 p-3 text-sm text-danger"
    >
      <CircleAlert size={17} className="mt-0.5 shrink-0" />

      <p>{message}</p>
    </div>
  );
}
