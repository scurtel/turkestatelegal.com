const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";

function isGoogleSearchEnabled() {
  return (
    process.env.GEMINI_GOOGLE_SEARCH_ENABLED === "true" ||
    process.env.GEMINI_ENABLE_SEARCH_GROUNDING === "true"
  );
}

function extractGroundingMetadata(data) {
  const gm = data?.candidates?.[0]?.groundingMetadata;
  if (!gm) return null;

  const chunks = gm.groundingChunks || [];
  const sources = chunks
    .map((chunk) => ({
      title: chunk.web?.title || chunk.retrievedContext?.title || null,
      url: chunk.web?.uri || chunk.retrievedContext?.uri || null
    }))
    .filter((source) => source.url);

  return {
    sources,
    webSearchQueries: gm.webSearchQueries || [],
    groundingSupports: gm.groundingSupports || [],
    searchEntryPoint: gm.searchEntryPoint || null
  };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateWithGemini(prompt, options = {}) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("Missing GEMINI_API_KEY in environment.");
  }

  const model = options.model || DEFAULT_GEMINI_MODEL;
  const endpoint =
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const wantsJson = Boolean(
    options.generationConfig?.responseMimeType === "application/json"
  );
  const searchWanted =
    options.grounding !== false && isGoogleSearchEnabled();
  // Prefer search grounding over JSON mime when enabled (parse JSON from free text).
  const useGrounding = searchWanted && options.forceJson !== true;

  const payload = {
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }]
      }
    ]
  };

  if (options.generationConfig) {
    payload.generationConfig = { ...options.generationConfig };
    if (useGrounding) {
      delete payload.generationConfig.responseMimeType;
    }
  } else if (wantsJson && !useGrounding) {
    payload.generationConfig = { responseMimeType: "application/json" };
  }

  if (useGrounding) {
    payload.tools = [{ google_search: {} }];
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini request failed: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  const text =
    data?.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim() || "";

  if (!text) {
    const blockReason = data?.promptFeedback?.blockReason;
    const finishReason = data?.candidates?.[0]?.finishReason;
    throw new Error(
      `Gemini returned an empty response. blockReason=${String(
        blockReason
      )} finishReason=${String(finishReason)}`
    );
  }

  const grounding = extractGroundingMetadata(data);
  if (options.includeGrounding) {
    return { text, grounding };
  }
  return text;
}

/**
 * Calls generateWithGemini with simple exponential backoff on failure.
 * @param {string} prompt
 * @param {object} options
 * @param {number} [options.maxRetries=3]
 * @param {number} [options.retryDelayMs=2000] base delay; multiplied by attempt index
 */
async function generateWithGeminiWithRetry(prompt, options = {}) {
  const maxRetries = options.maxRetries ?? 3;
  const retryDelayMs = options.retryDelayMs ?? 2000;
  const { maxRetries: _mr, retryDelayMs: _rd, ...geminiOptions } = options;

  let lastError;
  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    try {
      return await generateWithGemini(prompt, geminiOptions);
    } catch (error) {
      lastError = error;
      const message = error instanceof Error ? error.message : String(error);
      console.warn(
        `Gemini request failed (attempt ${attempt}/${maxRetries}): ${message}`
      );
      if (attempt < maxRetries) {
        await sleep(retryDelayMs * attempt);
      }
    }
  }
  throw lastError;
}

module.exports = {
  DEFAULT_GEMINI_MODEL,
  generateWithGemini,
  generateWithGeminiWithRetry,
  extractGroundingMetadata,
  isGoogleSearchEnabled
};
