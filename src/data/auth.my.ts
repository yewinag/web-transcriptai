/** Burmese (Myanmar) text of the register and login pages. Mirrors `auth.ts`. */
import type { AuthFormContent } from "@/types/auth";
import { loginContent, registerContent } from "@/data/auth";

export const registerContentMy: AuthFormContent = {
  title: "အကောင့် ဖန်တီးရန်",
  fields: registerContent.fields.map((field) => ({
    ...field,
    label:
      field.name === "email"
        ? "အီးမေးလ်"
        : field.name === "password"
          ? "စကားဝှက် (အနည်းဆုံး ၈ လုံး)"
          : "စကားဝှက် အတည်ပြုရန်",
  })),
  submitLabel: "အကောင့် ဖန်တီးရန်",
  switchText: "အကောင့်ရှိပြီးသားလား?",
  switchLink: { label: "ဝင်ရောက်ရန်", href: "/login" },
};

export const loginContentMy: AuthFormContent = {
  title: "ဝင်ရောက်ရန်",
  fields: loginContent.fields.map((field) => ({
    ...field,
    label: field.name === "email" ? "အီးမေးလ်" : "စကားဝှက်",
  })),
  submitLabel: "ဝင်ရောက်ရန်",
  switchText: "TranscriptAI တွင် ပထမဆုံး အသုံးပြုသူလား?",
  switchLink: { label: "အကောင့်ဖန်တီးရန်", href: "/register" },
};
