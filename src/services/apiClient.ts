export async function chat(messages: unknown[], userContext: Record<string, unknown>) {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, userContext }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Chat API error: ${res.status} ${text}`);
  }

  // By default the chat endpoint streams responses; if you need a JSON body, adapt accordingly.
  return res;
}
