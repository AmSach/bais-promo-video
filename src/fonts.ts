import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";
import { loadFont as loadInstrumentSerif } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

const outfit = loadOutfit("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const instrumentSerif = loadInstrumentSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
});

const plusJakarta = loadPlusJakartaSans("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

export const DISPLAY_FONT = outfit.fontFamily;
export const SERIF_FONT = instrumentSerif.fontFamily;
export const BODY_FONT = plusJakarta.fontFamily;
export const MONO_FONT = jetBrainsMono.fontFamily;
