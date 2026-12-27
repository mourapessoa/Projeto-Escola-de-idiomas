/**
 * Síntese de voz (Web Speech API) para ouvir palavras e frases no idioma estudado.
 * Não depende de serviço externo: usa as vozes instaladas no navegador/dispositivo.
 */
export interface SpeakHandlers {
  onStart?: () => void;
  onEnd?: () => void;
}

export function canSpeak(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function speakText(
  text: string,
  lang: string,
  rate = 0.9,
  handlers: SpeakHandlers = {}
): boolean {
  if (!text.trim() || !canSpeak()) return false;

  const synth = window.speechSynthesis;
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;
  utterance.rate = rate;

  const normalizedLang = lang.replace("_", "-").toLowerCase();
  const voices = synth.getVoices();
  const match =
    voices.find((v) => v.lang.replace("_", "-").toLowerCase() === normalizedLang) ??
    voices.find((v) => v.lang.replace("_", "-").toLowerCase().startsWith(normalizedLang.split("-")[0]));
  if (match) utterance.voice = match;

  utterance.onstart = () => handlers.onStart?.();
  utterance.onend = () => handlers.onEnd?.();
  utterance.onerror = () => handlers.onEnd?.();

  synth.speak(utterance);
  return true;
}
