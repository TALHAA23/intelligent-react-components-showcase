// import { AIButton } from "intelligent-react-components";
import type { Route } from "./+types/home";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "AIButton" },
    { name: "description", content: "Demo of AI Button" },
  ];
}

import PresentationLayout from "~/components/presentation-layout";
import { AIButton, IRCProvider, DevTool } from "intelligent-react-components-2";
import { firebaseConfig } from "~/utils";

export default function Home() {
  const btn = (
    <AIButton
      prompt="upon click greet the user using alert"
      filename="btn"
      listener="onClick"
      cacheResponse={false}
    />
  );

  return (
    <PresentationLayout
      title="AI Button"
      subtitle="An action-first element that listens to your prompt and sets up its own click behavior — no manual functions, just describe what should happen."
      rightContent={
        <div className="w-full h-full bg-black/5 rounded-xl flex items-center justify-center border border-white/10 shadow-xl">
          <IRCProvider>
            <DevTool />
            {btn}
          </IRCProvider>
        </div>
      }
      link="https://talha23-irc-docs.vercel.app/docs/properties/aiButton"
    />
  );
}
