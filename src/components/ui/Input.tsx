import { on } from "events";
import React from "react";
import { Eye, EyeOff } from "lucide-react";

interface MyInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {

  label?: string;
  isRequired?: boolean;
  type?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  error?: string | null;
}

export default function Input({ label, error, isRequired, type = "text", onValueChange, value, ...props }: MyInputProps) {
    const [showPassword, setShowPassword] = React.useState(false);
    const [internalType, setInternalType] = React.useState(type === "date" ? "text" : type);


  return (
    <div className="w-full group">
      <div className="relative border-b border-white/20 transition-all focus-within:border-[rgb(var(--color-primary))] input-focus-glow">
        {isRequired && (
          <sup className="text-red-500 absolute top-1">*</sup>
        )}
        <input
            required={isRequired}
            placeholder={label}
            className="input "
            onChange={(e) => onValueChange?.(e.target.value)}
            type={showPassword ? "text" : internalType}

            onFocus={() => {if (type === "date") setInternalType('date');}}

            onBlur={() => {if(type === "date" && !value) setInternalType("text");}}

            value={value}
            {...props}
        />

        {type === "password" && (
            <button
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none"
            onClick={() => setShowPassword((prev) => !prev)}
            >
            {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
            </button>
        )}

        

      </div>

      {error && <span className="warning_password">{error}</span>}
    </div>
  );
}