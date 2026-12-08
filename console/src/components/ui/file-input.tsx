import { Upload } from "lucide-react";
import { useFormFieldId } from "../FormField";
import { buttonVariants } from "./button";
import { cn } from "../../lib/utils";

const IMAGE_ACCEPT =
  "image/jpeg,image/png,image/webp,image/heic,image/heif,.jpg,.jpeg,.png,.webp,.heic,.heif,image/*";

type FileInputProps = {
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onFiles: (files: FileList | null) => void;
  buttonLabel?: string;
  className?: string;
  id?: string;
};

/**
 * 使用 label + input 原生关联，避免 iOS / 手机浏览器拦截 programmatic click。
 */
export function FileInput({
  accept = IMAGE_ACCEPT,
  multiple,
  disabled,
  onFiles,
  buttonLabel = "选择图片",
  className,
  id: idProp,
}: FileInputProps) {
  const fieldId = useFormFieldId();
  const id = idProp ?? fieldId;

  return (
    <label
      htmlFor={disabled ? undefined : id}
      className={cn(
        buttonVariants({ variant: "outline" }),
        "h-11 min-h-11 w-fit max-w-full cursor-pointer gap-2 px-4",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      <input
        id={id}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(e) => {
          onFiles(e.target.files);
          e.target.value = "";
        }}
      />
      <Upload className="h-4 w-4 shrink-0" aria-hidden />
      <span className="truncate">{buttonLabel}</span>
    </label>
  );
}