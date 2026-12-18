import { SiAnthropic, SiGoogle, SiHubspot, SiReact, SiZapier } from "react-icons/si";
// Simple Icons dropped the OpenAI mark in react-icons 5.7, so it comes from
// Remix Icon instead; RiOpenaiFill matches the solid style of the Si icons.
import { RiOpenaiFill } from "react-icons/ri";
import { N8nIcon } from "./icons/N8nIcon";
import { TwilioIcon } from "./icons/TwilioIcon";
import { useDict } from "../i18n";
import ui from "../i18n/dict/ui";

/* The tools a client meets in the finished work, all of them named in the CV
   or on a service page. Until 18.12.2026 this was an endless marquee of
   sixteen developer marks (Docker, Kubernetes, PostgreSQL, Git and the like):
   a template element that tells a buyer nothing, and endless motion without a
   way to stop it (WCAG 2.2.2). It is a still row now; the name keeps its old
   component name so the three homepages need no change.

   Colours are the brand colours, each above 3:1 on the dark ground;
   .tech-mark darkens them on the light ground (index.css). */
const WERKZEUGE = [
  { Icon: N8nIcon, name: "n8n", color: "#EA4B71" },
  { Icon: SiZapier, name: "Zapier", color: "#FF4A00" },
  { Icon: RiOpenaiFill, name: "OpenAI", color: "#10a37f" },
  { Icon: SiAnthropic, name: "Claude", color: "#D97757" },
  { Icon: SiHubspot, name: "HubSpot", color: "#FF7A59" },
  { Icon: TwilioIcon, name: "Twilio", color: "#F22F46" },
  { Icon: SiGoogle, name: "Google Workspace", color: "#4285F4" },
  { Icon: SiReact, name: "React", color: "#61DAFB" },
];

export const TechMarquee = () => {
  const chrome = useDict(ui);

  return (
    <section aria-label="Tech stack" className="bg-ink py-10">
      <div className="mx-auto w-full max-w-6xl px-4">
        <p className="label">{chrome.techStack}</p>
        <ul className="flex flex-wrap gap-x-9 gap-y-5">
          {WERKZEUGE.map(({ Icon, name, color }) => (
            <li key={name} className="flex items-center gap-2.5">
              <Icon
                className="tech-mark h-6 w-6 shrink-0"
                style={{ color }}
                // Decorative: the name is the text right beside it.
                aria-hidden="true"
              />
              <span className="whitespace-nowrap text-sm text-paper-soft">{name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
