import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function InputField({ label, error, id, className, ...props }: InputFieldProps) {
  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-foreground mb-1.5"
        >
          {label}
        </label>
      )}
      <Input id={id} className={cn(error && "border-destructive", className)} {...props} />
      {error && <p className="mt-1 text-sm text-destructive">{error}</p>}
    </div>
  );
}
