import { AIForm } from "intelligent-react-components-2";
import type { Route } from "./+types/home";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "AIForm" },
    { name: "description", content: "Demo of AI Form" },
  ];
}

import PresentationLayout from "~/components/presentation-layout";
export default function Home() {
  const form = (
    <AIForm
      prompt="A simple contact form."
      filename="form"
      listener="onSubmit"
      cacheResponse={false}
      fieldDefinitions={[
        {
          id: "name",
          fieldDefination: "Name",
          type: "text",
        },
        {
          id: "email",
          fieldDefination: "Email",
          type: "email",
        },
        {
          id: "message",
          fieldDefination: "Type Your Message",
          type: "textarea",
        },
      ]}
    />
  );
  return (
    <PresentationLayout
      title="AI Form"
      subtitle="A container of collaboration — using one prompt to coordinate submission logic, field validation, and user feedback across the form as a whole."
      rightContent={
        <div className="w-full h-full bg-black/5 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 shadow-xl">
          {/* form goes here */}
          {form}
        </div>
      }
      link="https://talha23-irc-docs.vercel.app/docs/properties/aiForm"
    />
  );
}
