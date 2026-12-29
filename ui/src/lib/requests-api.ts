export const requestCategories = [
  "Home services",
  "Events",
  "Design & creative",
  "Moving",
  "Technology",
] as const;

export type RequestCategory = (typeof requestCategories)[number];

export type RequestRecord = {
  id: number;
  title: string;
  category: RequestCategory;
  budget: number;
  city: string;
  quoteCount: number;
  createdAt: string;
};

export type CreateRequestInput = Omit<
  RequestRecord,
  "id" | "quoteCount" | "createdAt"
>;

const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"
).replace(/\/$/, "");

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRequestCategory(value: unknown): value is RequestCategory {
  return (
    typeof value === "string" &&
    requestCategories.some((category) => category === value)
  );
}

function parseRequestRecord(value: unknown): RequestRecord {
  if (
    !isRecord(value) ||
    typeof value.id !== "number" ||
    typeof value.title !== "string" ||
    !isRequestCategory(value.category) ||
    typeof value.budget !== "number" ||
    typeof value.city !== "string" ||
    typeof value.quoteCount !== "number" ||
    typeof value.createdAt !== "string" ||
    Number.isNaN(Date.parse(value.createdAt))
  ) {
    throw new Error("The API returned a request with an invalid format.");
  }

  return {
    id: value.id,
    title: value.title,
    category: value.category,
    budget: value.budget,
    city: value.city,
    quoteCount: value.quoteCount,
    createdAt: value.createdAt,
  };
}

async function readResponse(response: Response): Promise<unknown> {
  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    throw new Error("The API returned an unreadable response.");
  }

  if (!response.ok) {
    if (isRecord(payload) && "message" in payload) {
      const { message } = payload;
      if (typeof message === "string") {
        throw new Error(message);
      }
      if (Array.isArray(message)) {
        const messages = message.filter(
          (item): item is string => typeof item === "string",
        );
        if (messages.length > 0) {
          throw new Error(messages.join(" "));
        }
      }
    }

    throw new Error(`The API request failed with status ${response.status}.`);
  }

  return payload;
}

export async function fetchRequests(
  category?: RequestCategory,
  signal?: AbortSignal,
): Promise<RequestRecord[]> {
  const query = category
    ? `?category=${encodeURIComponent(category)}`
    : "";
  const response = await fetch(`${apiBaseUrl}/requests${query}`, {
    cache: "no-store",
    signal,
  });
  const payload = await readResponse(response);

  if (!Array.isArray(payload)) {
    throw new Error("The API returned an invalid request list.");
  }

  return payload.map(parseRequestRecord);
}

export async function saveRequest(
  input: CreateRequestInput,
): Promise<RequestRecord> {
  const response = await fetch(`${apiBaseUrl}/requests`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return parseRequestRecord(await readResponse(response));
}
