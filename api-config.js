window.NORA_API_CONFIG = Object.freeze({
  "ollamaBaseUrl": "http://127.0.0.1:11434",
  "ollamaModel": "qwen2.5:3b",
  "geminiModel": "gemini-3.8-flash",
  "geminiFallbackModels": ["gemini-3.5-flash-lite"],
  "terminal": {
    "model": "gemini-3.8-flash",
    "fallbackModels": ["gemini-3.5-flash-lite"]
  },
  "chat": {
    "model": "gemini-3.8-flash",
    "fallbackModels": ["gemini-3.5-flash-lite"]
  }
});
