import { site } from "@/data/site";
import { whatsappNumber } from "@/data/hilux";

/**
 * Shared enquiry state.
 * useCase is set by the hero. variant and group are set by the details section.
 * Empty strings are omitted from the WhatsApp message.
 */
export type EnquiryState = {
  useCase: string;
  variant: string;
  group: string;
};

const initialState: EnquiryState = {
  useCase: "",
  variant: "",
  group: "Overview",
};

let state: EnquiryState = initialState;
const listeners = new Set<() => void>();

export function getEnquirySnapshot() {
  return state;
}

export function getEnquiryServerSnapshot() {
  return initialState;
}

export function subscribeEnquiry(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function patchEnquiry(patch: Partial<EnquiryState>) {
  const next: EnquiryState = { ...state, ...patch };
  if (
    next.useCase === state.useCase &&
    next.variant === state.variant &&
    next.group === state.group
  ) {
    return;
  }
  state = next;
  listeners.forEach((listener) => listener());
}

export function setHeroUseCase(useCase: string) {
  patchEnquiry({ useCase });
}

export function whatsappMessage(enquiry: EnquiryState) {
  const lines = ["Hello, I'm interested in the Toyota Hilux."];
  const useCase = enquiry.useCase.trim();
  const variant = enquiry.variant.trim();
  if (useCase) lines.push(`Use: ${useCase}`);
  if (variant) lines.push(`Variant: ${variant}`);
  lines.push(
    `I saw this on ${site.campaign}. Please share availability and pricing.`,
  );
  return lines.join("\n");
}

export function whatsappHref(enquiry: EnquiryState) {
  const text = encodeURIComponent(whatsappMessage(enquiry));
  return `https://wa.me/${whatsappNumber}?text=${text}`;
}
