import { Lightbulb, RotateCcw } from "lucide-react";
import { useMemo } from "react";
import type { GenerationParams } from "./types";
import {
  AREAS,
  ASPECT_RATIOS,
  OUTPUT_FORMATS,
  RESPONSE_FORMATS,
} from "./types";
import {
  AREA_LABELS_FULL,
  OUTPUT_FORMAT_LABELS,
  RATIO_LABELS,
  RATIO_LABELS_FULL,
  RESPONSE_FORMAT_LABELS,
  RESPONSE_FORMAT_LABELS_FULL,
} from "./paramLabels";
import { randomInspiration } from "./inspirationPrompts";
import { FormInput, FormTextarea } from "./components/FormField";
import { FormSelect, type SelectOption } from "./components/FormSelect";
import {
  FormSection,
  FormSettingRow,
  SwitchRow,
} from "./components/FormSettingRow";
import { CheckboxRow } from "./components/CheckboxRow";
import { Button } from "./components/ui/button";
import { SegmentedControl } from "./components/ui/segmented-control";
import { Slider } from "./components/ui/slider";
type Props = {
  params: GenerationParams;
  onChange: (next: GenerationParams) => void;
  showPromptEnhance?: boolean;
};

const outputFormatOptions = OUTPUT_FORMATS.filter((f) => f !== "jpg").map((f) => ({
  value: f as GenerationParams["output_format"],
  label: OUTPUT_FORMAT_LABELS[f] ?? f.toUpperCase(),
}));

const responseFormatOptions: SelectOption<GenerationParams["response_format"]>[] =
  RESPONSE_FORMATS.map((f) => ({
    value: f,
    label: RESPONSE_FORMAT_LABELS[f] ?? f,
    description: RESPONSE_FORMAT_LABELS_FULL[f],
  }));

const ratioOptions: SelectOption[] = ASPECT_RATIOS.map((r) => ({
  value: r,
  label: RATIO_LABELS[r] ?? r,
  description: RATIO_LABELS_FULL[r],
}));

const countOptions: SelectOption[] = Array.from({ length: 10 }, (_, i) => {
  const n = String(i + 1);
  return { value: n, label: n };
});

function clampCount(n: number): number {
  if (Number.isNaN(n)) return 1;
  return Math.min(10, Math.max(1, Math.round(n)));
}

function clampQuality(n: number): number {
  if (Number.isNaN(n)) return 95;
  return Math.min(100, Math.max(0, Math.round(n)));
}

export function ParamFields({ params, onChange, showPromptEnhance = true }: Props) {
  const useCustomPixels =
    params.size.trim() !== "" && params.size.trim() !== "auto";

  const set = <K extends keyof GenerationParams>(key: K, value: GenerationParams[K]) => {
    onChange({ ...params, [key]: value });
  };

  const setStream = (stream: boolean) => {
    onChange({
      ...params,
      stream,
      ...(stream && params.response_format === "b64_json" ? { response_format: "url" as const } : {}),
    });
  };

  const advancedSummary = useMemo(() => {
    const fmt = OUTPUT_FORMAT_LABELS[params.output_format] ?? "JPEG";
    const ret = params.response_format === "b64_json" ? "Base64" : "链接";
    const enhance = showPromptEnhance && !params.disable_prompt_enhanced ? "增强开" : "增强关";
    return `${fmt} · ${ret} · ${enhance}`;
  }, [params.output_format, params.response_format, params.disable_prompt_enhanced, showPromptEnhance]);

  return (
    <div className="flex flex-col gap-6">
      {/* 提示词 */}
      <section>
        <div className="mb-2 flex items-center justify-between gap-2 px-0.5">
          <h3 className="text-sm font-semibold text-neutral-900">提示词</h3>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 text-xs text-neutral-600"
              onClick={() => set("prompt", "")}
              title="清空"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              清空
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 gap-1.5 text-xs text-neutral-600"
              onClick={() => set("prompt", randomInspiration())}
            >
              <Lightbulb className="h-3.5 w-3.5" />
              来点灵感
            </Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50/50">
          <FormTextarea
            value={params.prompt}
            onChange={(e) => set("prompt", e.target.value)}
            placeholder="描述主体、风格、光线与构图。图片编辑时请用「图 1、图 2」说明参考图用途。"
            maxLength={32000}
            rows={5}
            className="min-h-[120px] resize-y border-0 bg-transparent shadow-none focus-visible:ring-0 sm:min-h-[140px]"
          />
          {showPromptEnhance && (
            <div className="flex items-center justify-between gap-3 border-t border-neutral-200/80 bg-white px-4 py-2.5">
              <span className="text-sm font-medium text-neutral-800">提示词增强</span>
              <PromptEnhanceSwitch
                checked={!params.disable_prompt_enhanced}
                onCheckedChange={(on) => set("disable_prompt_enhanced", !on)}
              />
            </div>
          )}
        </div>
      </section>

      {/* 参数设置 */}
      <FormSection title="参数设置">
        <FormSettingRow label="画面比例" hint={RATIO_LABELS_FULL[params.aspect_ratio]}>
          <FormSelect
            value={params.aspect_ratio}
            onValueChange={(v) => set("aspect_ratio", v)}
            options={ratioOptions}
            placeholder="比例"
          />
        </FormSettingRow>

        {!useCustomPixels ? (
          <FormSettingRow label="分辨率档位" hint={AREA_LABELS_FULL[params.area]}>
            <SegmentedControl
              value={params.area}
              onValueChange={(v) => set("area", v)}
              options={AREAS.map((a) => ({
                value: a,
                label: a,
              }))}
            />
          </FormSettingRow>
        ) : (
          <FormSettingRow label="宽高（像素）" hint="例如 2720x1536" controlClassName="sm:max-w-none">
            <FormInput
              value={params.size}
              onChange={(e) => set("size", e.target.value)}
              placeholder="2720x1536"
              className="font-mono"
              inputMode="text"
              autoComplete="off"
            />
          </FormSettingRow>
        )}

        <FormSettingRow label="生成数量" hint="同一段描述可生成多张">
          <FormSelect
            value={String(params.n)}
            onValueChange={(v) => set("n", clampCount(Number(v)))}
            options={countOptions}
          />
        </FormSettingRow>

        {params.n > 1 && (
          <div className="border-t border-neutral-100 px-4 py-3">
            <CheckboxRow checked={params.stream} onCheckedChange={setStream}>
              边生成边显示（多张时）
            </CheckboxRow>
          </div>
        )}
      </FormSection>

      {/* 高级设置 */}
      <details className="group overflow-hidden rounded-xl border border-neutral-200 bg-white">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-medium text-neutral-900 [&::-webkit-details-marker]:hidden">
          <span>高级设置</span>
          <span className="truncate text-xs font-normal text-neutral-500">{advancedSummary}</span>
        </summary>
        <div className="border-t border-neutral-100">
          <SwitchRow
            label="自定义像素宽高"
            hint="关闭时使用「画面比例 + 分辨率档位」"
            checked={useCustomPixels}
            onCheckedChange={(on) =>
              onChange({ ...params, size: on ? "2720x1536" : "auto" })
            }
          />

          <FormSettingRow label="输出格式">
            <SegmentedControl
              value={params.output_format}
              onValueChange={(v) => set("output_format", v)}
              options={outputFormatOptions}
              size="sm"
            />
          </FormSettingRow>

          <FormSettingRow
            label="返回方式"
            hint="本机历史推荐 Base64"
            controlClassName="sm:max-w-none"
          >
            <FormSelect
              value={params.response_format}
              disabled={params.stream}
              onValueChange={(v) => set("response_format", v)}
              options={responseFormatOptions}
            />
          </FormSettingRow>

          <div className="border-b border-neutral-100 px-4 py-3 last:border-b-0">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-neutral-900">压缩质量</p>
              <FormInput
                type="number"
                min={0}
                max={100}
                value={params.output_compression}
                onChange={(e) =>
                  set("output_compression", clampQuality(Number(e.target.value)))
                }
                onBlur={(e) =>
                  set("output_compression", clampQuality(Number(e.target.value)))
                }
                className="h-9 w-14 shrink-0 px-2 text-center font-mono text-sm"
              />
            </div>
            <Slider
              min={0}
              max={100}
              step={1}
              value={[params.output_compression]}
              onValueChange={([v]) => set("output_compression", v)}
              className="mt-3"
            />
          </div>

          {params.n <= 1 && (
            <div className="px-4 py-3">
              <CheckboxRow checked={params.stream} onCheckedChange={setStream}>
                流式返回（SSE）
              </CheckboxRow>
            </div>
          )}
        </div>
      </details>
    </div>
  );
}

function PromptEnhanceSwitch({
  checked,
  onCheckedChange,
}: {
  checked: boolean;
  onCheckedChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={`relative inline-flex h-7 w-12 shrink-0 rounded-full transition-colors ${
        checked ? "bg-neutral-900" : "bg-neutral-200"
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
          checked ? "translate-x-5" : ""
        }`}
      />
    </button>
  );
}