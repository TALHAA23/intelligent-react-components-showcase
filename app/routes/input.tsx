import { AIInput } from "intelligent-react-components-2";
import type { Route } from "./+types/home";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "AIInput" },
    { name: "description", content: "Demo of AI Input" },
  ];
}

import PresentationLayout from "~/components/presentation-layout";
export default function Home() {
  const input = (
    <AIInput
      prompt="Validate user input it should not exceed 20 character. show error when exceed. Additionally convert the first char to uppercase"
      listener="onInput"
      type="text"
      filename="input"
      cacheResponse={false}
    />
  );

  return (
    <PresentationLayout
      title="AI Input"
      subtitle="A data-focused field that uses your prompt to define validation, formatting, restrictions, and user guidance — all without writing explicit logic."
      rightContent={
        <div className="w-full h-full bg-black/5 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 shadow-xl">
          <div className="">{input}</div>
        </div>
      }
      link="https://talha23-irc-docs.vercel.app/docs/properties/aiInput"
    />
  );
}
