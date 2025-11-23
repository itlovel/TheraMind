// src/types/mood.ts
export type MoodType = "happy" | "calm" | "dizzy" | "angry" | "sad";

export const MOOD_OPTIONS: {
  value: MoodType;
  label: string;
  iconSrc: string;
  color: string;
}[] = [
  {
    value: "happy",
    label: "Senang",
    iconSrc: "/images/moods/happy.png",
    color: "#F2AEBB",
  },
  {
    value: "calm",
    label: "Tenang",
    iconSrc: "/images/moods/calm.png",
    color: "#A7AAE1",
  },
  {
    value: "dizzy",
    label: "Pusing",
    iconSrc: "/images/moods/dizzy.png",
    color: "#F5D3C4",
  },
  {
    value: "angry",
    label: "Kesal",
    iconSrc: "/images/moods/angry.png",
    color: "#F2AEBB",
  },
  {
    value: "sad",
    label: "Sedih",
    iconSrc: "/images/moods/sad.png",
    color: "#A7AAE1",
  },
];

export const MOOD_COLORS: Record<MoodType, string> = {
  happy: "#F2AEBB",
  calm: "#A7AAE1",
  dizzy: "#F5D3C4",
  angry: "#F2AEBB",
  sad: "#A7AAE1",
};

export function isMood(val: unknown): val is MoodType {
  return (
    val === "happy" ||
    val === "calm" ||
    val === "dizzy" ||
    val === "angry" ||
    val === "sad"
  );
}