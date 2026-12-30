import { Sparkles } from "lucide-react";
import { MODELS } from "./types";
import type { GenerationParams } from "./types";
import { MODEL_LABELS, MODEL_LABELS_FULL } from "./paramLabels";
import { FormSelect, type SelectOption } from "./components/FormSelect";

const modelOptions: SelectOption<GenerationParams["model"]>[] = MODELS.map((m) => ({
  value: m,
  label: MODEL_LABELS[m] ?? m,
  description: MODEL_LABELS_FULL[m],
}));

type Props = {
  value: GenerationParams["model"];
  onValueChange: (v: GenerationParams["model"]) => void;
};

export function ModelSelector({ value, onValueChange }: Props) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-50/80 px-3 py-2">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-neutral-700 shadow-sm">
        <Sparkles className="h-4 w-4" strokeWidth={2} />
      </span>
      <div className="min-w-0 flex-1">
        <FormSelect
          value={value}
          onValueChange={onValueChange}
          options={modelOptions}
          placeholder="选择模型"
        />
      </div>
    </div>
  );
}