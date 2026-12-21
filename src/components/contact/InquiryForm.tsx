"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, FileText, Upload, X, Check } from "lucide-react";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";

/**
 * 工程詢價表單（前端互動雛型）
 * - 必填驗證、Email / 電話格式檢查
 * - 圖面拖放上傳（僅於前端列出檔案，不會傳送）
 * - 送出後顯示確認畫面
 * 串接後端時，將 handleSubmit 內的模擬延遲替換為 API 呼叫即可。
 */

const MAX_FILES = 10;
const MAX_SIZE = 20 * 1024 * 1024;
const ACCEPT = [".pdf", ".dwg", ".dxf", ".jpg", ".jpeg", ".png", ".heic"];

const typeOptions = [...services.map((s) => ({ value: s.slug, label: s.zh })), { value: "other", label: "其他／不確定" }];

const timelineOptions = ["一個月內", "一至三個月", "三個月以上", "尚未確定"];

type Fields = {
  company: string;
  name: string;
  phone: string;
  email: string;
  type: string;
  location: string;
  timeline: string;
  message: string;
  agree: boolean;
};

type Errors = Partial<Record<keyof Fields | "files", string>>;

const formatSize = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

export function InquiryForm({ initialType }: { initialType?: string }) {
  const uid = useId();
  const [fields, setFields] = useState<Fields>({
    company: "",
    name: "",
    phone: "",
    email: "",
    type: typeOptions.some((o) => o.value === initialType) ? initialType! : "",
    location: "",
    timeline: "",
    message: "",
    agree: false,
  });
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [dragOver, setDragOver] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const fileInput = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setFields((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list);
    const rejected: string[] = [];
    const ok = incoming.filter((f) => {
      const ext = "." + (f.name.split(".").pop() ?? "").toLowerCase();
      if (!ACCEPT.includes(ext)) return rejected.push(`${f.name}：不支援的格式`), false;
      if (f.size > MAX_SIZE) return rejected.push(`${f.name}：超過 20 MB`), false;
      return true;
    });
    setFiles((prev) => {
      const merged = [...prev];
      ok.forEach((f) => {
        if (!merged.some((m) => m.name === f.name && m.size === f.size)) merged.push(f);
      });
      if (merged.length > MAX_FILES) rejected.push(`最多上傳 ${MAX_FILES} 個檔案`);
      return merged.slice(0, MAX_FILES);
    });
    setErrors((e) => ({ ...e, files: rejected.length ? rejected.join("；") : undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!fields.name.trim()) e.name = "請填寫聯絡人";
    if (!fields.phone.trim()) e.phone = "請填寫電話";
    else if (!/^[0-9+\-()#\s]{8,20}$/.test(fields.phone.trim())) e.phone = "電話格式不正確";
    if (fields.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) e.email = "電子郵件格式不正確";
    if (!fields.type) e.type = "請選擇工程類型";
    if (fields.message.trim().length < 10) e.message = "請簡述工程需求（至少 10 字）";
    if (!fields.agree) e.agree = "請勾選同意個人資料使用說明";
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    // TODO: 串接後端 API（目前僅模擬送出）
    await new Promise((r) => setTimeout(r, 900));
    const top = (formRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 120;
    setStatus("done");
    window.scrollTo({ top, behavior: "smooth" });
  };

  const reset = () => {
    setFields({ company: "", name: "", phone: "", email: "", type: "", location: "", timeline: "", message: "", agree: false });
    setFiles([]);
    setErrors({});
    setStatus("idle");
  };

  if (status === "done") {
    const typeLabel = typeOptions.find((o) => o.value === fields.type)?.label;
    return (
      <div className="border-t border-ink pt-10" role="status">
        <span className="flex size-12 items-center justify-center bg-ink text-paper">
          <Check aria-hidden strokeWidth={1.5} className="size-6" />
        </span>
        <h2 className="mt-8 text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-medium tracking-[0.03em]">已收到您的詢價資料</h2>
        <p className="mt-4 max-w-md text-[0.9375rem] leading-[1.9] text-mute-strong">
          {fields.name} 您好，我們將以 {fields.phone} 與您聯繫，確認{typeLabel}工程的細節。
        </p>
        <dl className="mt-10 max-w-lg border-t border-line-strong text-[0.875rem]">
          {[
            ["工程類型", typeLabel],
            ["施工地點", fields.location || "—"],
            ["預計時程", fields.timeline || "—"],
            ["附件", files.length ? `${files.length} 個檔案` : "—"],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6rem_1fr] border-b border-line py-3">
              <dt className="text-mute">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-[0.75rem] tracking-[0.04em] text-accent">
          此為前端示範：表單尚未串接後端，資料與檔案並未實際送出。
        </p>
        <button
          type="button"
          onClick={reset}
          className="link-line mt-10 pb-1 text-[0.9375rem] font-medium tracking-[0.02em]"
        >
          填寫新的詢價
        </button>
      </div>
    );
  }

  const fieldId = (k: string) => `${uid}-${k}`;
  const errId = (k: string) => `${uid}-${k}-err`;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="border-t border-ink">
      <fieldset className="grid gap-x-8 sm:grid-cols-2">
        <legend className="sr-only">聯絡資料</legend>
        <TextField id={fieldId("company")} label="公司名稱" value={fields.company} onChange={(v) => set("company", v)} autoComplete="organization" />
        <TextField
          id={fieldId("name")}
          field="name"
          label="聯絡人"
          required
          value={fields.name}
          onChange={(v) => set("name", v)}
          error={errors.name}
          errorId={errId("name")}
          autoComplete="name"
        />
        <TextField
          id={fieldId("phone")}
          field="phone"
          label="電話"
          required
          type="tel"
          inputMode="tel"
          value={fields.phone}
          onChange={(v) => set("phone", v)}
          error={errors.phone}
          errorId={errId("phone")}
          autoComplete="tel"
        />
        <TextField
          id={fieldId("email")}
          field="email"
          label="電子郵件"
          type="email"
          value={fields.email}
          onChange={(v) => set("email", v)}
          error={errors.email}
          errorId={errId("email")}
          autoComplete="email"
        />
      </fieldset>

      {/* 工程類型 */}
      <fieldset className="border-b border-line-strong py-7" aria-describedby={errors.type ? errId("type") : undefined}>
        <legend className="float-left mb-4 w-full text-[0.8125rem] tracking-[0.06em] text-mute">
          工程類型 <span className="text-accent">*</span>
        </legend>
        <div className="clear-both flex flex-wrap gap-2">
          {typeOptions.map((o, i) => (
            <label key={o.value} className="cursor-pointer">
              <input
                type="radio"
                name="type"
                value={o.value}
                checked={fields.type === o.value}
                onChange={() => set("type", o.value)}
                data-field={i === 0 ? "type" : undefined}
                className="peer sr-only"
              />
              <span className="inline-flex h-10 items-center border border-line-strong px-4 text-[0.875rem] tracking-[0.04em] transition-colors duration-200 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-ink">
                {o.label}
              </span>
            </label>
          ))}
        </div>
        {errors.type && <ErrorText id={errId("type")}>{errors.type}</ErrorText>}
      </fieldset>

      <div className="grid gap-x-8 sm:grid-cols-2">
        <TextField id={fieldId("location")} label="施工地點" placeholder="縣市／區域" value={fields.location} onChange={(v) => set("location", v)} />
        <div className="border-b border-line-strong pt-6 pb-3">
          <label htmlFor={fieldId("timeline")} className="block text-[0.8125rem] tracking-[0.06em] text-mute">
            預計施工時間
          </label>
          <select
            id={fieldId("timeline")}
            value={fields.timeline}
            onChange={(e) => set("timeline", e.target.value)}
            className="mt-2 h-10 w-full cursor-pointer appearance-none bg-transparent bg-[length:12px] bg-[right_center] bg-no-repeat text-[1rem] outline-none"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2 4l4 4 4-4' fill='none' stroke='%23222522' stroke-width='1.2'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">請選擇</option>
            {timelineOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 需求說明 */}
      <div className={cn("border-b pt-6 pb-3", errors.message ? "border-accent" : "border-line-strong")}>
        <div className="flex items-baseline justify-between">
          <label htmlFor={fieldId("message")} className="text-[0.8125rem] tracking-[0.06em] text-mute">
            工程需求說明 <span className="text-accent">*</span>
          </label>
          <span className="tabular text-[0.75rem] text-mute">{fields.message.length} / 1000</span>
        </div>
        <textarea
          id={fieldId("message")}
          data-field="message"
          rows={5}
          maxLength={1000}
          value={fields.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? errId("message") : undefined}
          placeholder="例如：施工位置、大約尺寸、材質偏好、現場狀況等"
          className="mt-2 w-full resize-y bg-transparent text-[1rem] leading-[1.8] outline-none placeholder:text-mute/70"
        />
        {errors.message && <ErrorText id={errId("message")}>{errors.message}</ErrorText>}
      </div>

      {/* 圖面上傳 */}
      <div className="pt-8">
        <p className="text-[0.8125rem] tracking-[0.06em] text-mute">圖面／現場照片上傳</p>
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            addFiles(e.dataTransfer.files);
          }}
          className={cn(
            "mt-3 flex flex-col items-start gap-4 border border-dashed px-5 py-8 transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between md:px-8",
            dragOver ? "border-accent bg-accent/5" : "border-line-strong",
          )}
        >
          <div className="flex items-center gap-4">
            <Upload aria-hidden strokeWidth={1.25} className="size-7 shrink-0 text-mute" />
            <div>
              <p className="text-[0.9375rem]">拖曳檔案至此，或選擇檔案</p>
              <p className="mt-1 text-[0.75rem] tracking-[0.02em] text-mute">
                PDF、DWG、DXF、JPG、PNG・單檔 20 MB 以內・最多 {MAX_FILES} 個
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            className="h-10 shrink-0 border border-ink px-4 text-[0.875rem] tracking-[0.04em] transition-colors hover:bg-ink hover:text-paper"
          >
            選擇檔案
          </button>
          <input
            ref={fileInput}
            type="file"
            multiple
            accept={ACCEPT.join(",")}
            className="sr-only"
            tabIndex={-1}
            aria-hidden
            onChange={(e) => {
              addFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </div>
        {errors.files && <ErrorText>{errors.files}</ErrorText>}

        {files.length > 0 && (
          <ul className="mt-4 border-t border-line">
            {files.map((f) => (
              <li key={f.name + f.size} className="flex items-center gap-3 border-b border-line py-3 text-[0.875rem]">
                <FileText aria-hidden strokeWidth={1.25} className="size-4 shrink-0 text-mute" />
                <span className="min-w-0 flex-1 truncate">{f.name}</span>
                <span className="tabular shrink-0 text-[0.75rem] text-mute">{formatSize(f.size)}</span>
                <button
                  type="button"
                  onClick={() => setFiles((list) => list.filter((x) => x !== f))}
                  aria-label={`移除 ${f.name}`}
                  className="-mr-2 flex size-9 shrink-0 items-center justify-center text-mute transition-colors hover:text-ink"
                >
                  <X aria-hidden strokeWidth={1.5} className="size-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 同意與送出 */}
      <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <label className="flex cursor-pointer items-start gap-3 text-[0.875rem] leading-[1.7] text-mute-strong">
            <input
              type="checkbox"
              data-field="agree"
              checked={fields.agree}
              onChange={(e) => set("agree", e.target.checked)}
              aria-invalid={Boolean(errors.agree)}
              className="mt-1 size-4 shrink-0 cursor-pointer accent-[#222522]"
            />
            <span>我同意亞鉅工程使用以上資料聯繫並回覆本次工程詢價。</span>
          </label>
          {errors.agree && <ErrorText>{errors.agree}</ErrorText>}
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-14 shrink-0 items-center justify-between gap-10 bg-ink px-6 text-[0.9375rem] font-medium tracking-[0.06em] text-paper transition-colors duration-300 hover:bg-accent disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? "傳送中…" : "送出詢價"}
          <ArrowRight aria-hidden strokeWidth={1.5} className="size-4" />
        </button>
      </div>

      {Object.values(errors).some(Boolean) && (
        <p className="mt-6 text-[0.8125rem] text-accent" role="alert">
          部分欄位尚未完成，請檢查標示的項目。
        </p>
      )}
    </form>
  );
}

function TextField({
  id,
  field,
  label,
  value,
  onChange,
  required,
  error,
  errorId,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
}: {
  id: string;
  field?: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  error?: string;
  errorId?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  return (
    <div className={cn("border-b pt-6 pb-3 transition-colors", error ? "border-accent" : "border-line-strong focus-within:border-ink")}>
      <label htmlFor={id} className="block text-[0.8125rem] tracking-[0.06em] text-mute">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        id={id}
        data-field={field}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className="mt-2 h-10 w-full bg-transparent text-[1rem] outline-none placeholder:text-mute/70"
      />
      {error && <ErrorText id={errorId}>{error}</ErrorText>}
    </div>
  );
}

function ErrorText({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <p id={id} className="mt-2 text-[0.8125rem] text-accent">
      {children}
    </p>
  );
}
