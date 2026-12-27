import CaseStudyLayout from "../../components/case-study/CaseStudyLayout";
import StudyMediaRow from "../../components/case-study/StudyMediaRow";
import { Section, H3, P, UL } from "../../components/case-study/blocks";

const assets = import.meta.glob(
  "../../assets/case_study_media/chatgpt_highlights/**/*.{webp,png}",
  { eager: true, import: "default" },
);
function media(folder, captions) {
  return Object.entries(assets)
    .filter(([path]) => path.split("/").at(-2) === folder)
    .sort(([a], [b]) =>
      folder === "hero_section_img"
        ? Number(a.match(/(\d+)\.webp$/)?.[1]) -
          Number(b.match(/(\d+)\.webp$/)?.[1])
        : a.localeCompare(b, undefined, { numeric: true }),
    )
    .map(([src, url], index) => ({
      src: url,
      caption: captions[index] || "Design reference " + (index + 1),
    }));
}
const chat = media("hero_section_img", [
  "Select text to reveal the contextual toolbar.",
  "Choose a highlight color.",
  "The passage stays highlighted in the reply.",
  "Add an optional note.",
  "Write a short note beside the selection.",
  "Save or cancel the note.",
  "The counter shows the 240-character limit.",
  "A line marks the saved passage.",
  "Open the note from the highlight.",
  "Read the note alongside its source.",
  "Edit the note in place.",
  "Different colors distinguish saved passages.",
  "Open Highlights from navigation.",
  "My Highlights collects saved conversations.",
  "Row actions appear on hover.",
  "Select several rows for bulk actions.",
  "Pin important conversations.",
]);
const story = media("problem_statement_img", [
  "A research question begins in chat.",
  "A long answer contains a few useful lines.",
  "Useful passages move to other apps.",
  "Finding them later means searching several places.",
  "The original context gets lost.",
  "Unclear notes become harder to reuse.",
]);
const proofs = media("problem_proofs", []);
const forum = media("forum_posts", []);
const videos = import.meta.glob(
  "../../assets/case_study_media/chatgpt_highlights/videos/*.mp4",
  { eager: true, import: "default" },
);

const BLUE = "#50A2FF",
  GREEN = "#05DF72",
  PINK = "#FB64B6",
  PURPLE = "#C27AFF",
  ORANGE = "#FF8904",
  RED = "#FF6467";

const tint = (c) => ({
  background: `linear-gradient(225deg, ${c}26, transparent 65%)`,
  borderColor: `${c}55`,
});

function Card({ color, big, title, children }) {
  return (
    <div className="border p-6" style={tint(color)}>
      {big && (
        <p className="mb-2 text-5xl font-semibold" style={{ color }}>
          {big}
        </p>
      )}
      <p className="text-lg font-medium text-white">{title}</p>
      <p className="mt-2 text-sm leading-6 text-portfolio-text-secondary">
        {children}
      </p>
    </div>
  );
}

function Flow({ label, color, steps }) {
  return (
    <div className="border p-5" style={tint(color)}>
      <p className="mb-4 font-medium" style={{ color }}>
        {label}
      </p>
      <ol className="flex flex-wrap items-center gap-2">
        {steps.map((step, i) => (
          <li
            key={step}
            className="border border-white/10 bg-black/30 px-3 py-2 text-sm text-white"
          >
            <span className="mr-2" style={{ color }}>
              {i + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

const decisions = [
  [
    BLUE,
    "One default color",
    "Saving should take one click. Other colors are there when you want them.",
    "People may never discover the other four.",
  ],
  [
    PINK,
    "Notes are optional",
    "Most of the time I just want to keep the line, not write about it.",
    "A bare highlight may not remind you why you saved it.",
  ],
  [
    PURPLE,
    "Notes open on demand",
    "Always-open notes kept breaking up the reply.",
    "A closed note is easier to miss.",
  ],
  [
    GREEN,
    "Highlights can be hidden",
    "Sometimes you just want to read a clean answer again.",
    "A shortcut alone is hard to discover, so it needs a visible control too.",
  ],
];

// Add real interview quotes here, with permission. The section stays hidden until you do.
// { text: "their exact words", who: "Designer, interview 1" }
const quotes = [];

function DemoVideo({ src, title }) {
  return (
    <figure className="min-w-0">
      <video
        controls
        muted
        playsInline
        preload="metadata"
        src={src}
        className="w-full border border-white/10 bg-[#111]"
      />
      <figcaption className="mt-2 text-center text-sm text-portfolio-text-muted">
        {title}
      </figcaption>
    </figure>
  );
}

export default function ChatgptHighlightsCaseStudy() {
  return (
    <CaseStudyLayout
      title="ChatGPT Highlights"
      overview="A self-initiated concept that lets you highlight the useful lines in an AI reply, add a note and find them again."
      snapshot={[
        { label: "Role", text: "Solo · Research, UX, UI and prototype" },
        { label: "Type", text: "Independent concept" },
        { label: "Tools", text: "Figma, React and Tailwind CSS" },
        { label: "Scope", text: "Chat selection, notes and My Highlights" },
      ]}
    >
      <Section title="Save a line without leaving the chat" toc="Solution">
        <P>
          Picture this: ChatGPT gives you a long answer and only three lines are
          worth keeping. Instead of carrying them off to another app, you select
          them, pick a color and carry on reading. The line stays marked right
          where you found it, and also shows up in My Highlights.
        </P>
        <H3>Saving one passage: before and after</H3>
        <Flow
          label="What I did: 6 steps"
          color={RED}
          steps={[
            "Select the text",
            "Copy it",
            "Switch to another app",
            "Paste it",
            "Type what it was about",
            "Switch back to the chat",
          ]}
        />
        <Flow
          label="With Highlights: 2 steps"
          color={GREEN}
          steps={["Select the text", "Click highlight"]}
        />
        <p className="text-sm text-portfolio-text-muted">
          Counted by walking through both flows myself. Adding a note is one
          extra, optional step.
        </p>
        <div className="space-y-10">
          {Object.entries(videos)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([path, src], i) => (
              <DemoVideo
                key={path}
                src={src}
                title={"Solution walkthrough · Part " + (i + 1)}
              />
            ))}
        </div>
      </Section>

      <Section title="My useful answers ended up in three apps" toc="Problem">
        <P>
          I wanted to grow as a creator on X, so I asked ChatGPT to dig through
          the open-source X algorithm repository and tell me what actually
          matters. The answer was great. It was also very long.
        </P>
        <P>
          I copied the tips I liked into a WhatsApp chat with myself. Then I
          asked how to write tweets people actually read, got another long
          answer, and copied again. A few follow-ups later, my “notes” lived in
          three places and none of them remembered where a line came from.
        </P>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card color={GREEN} title="WhatsApp: the quick dump">
            I pasted tips into my self-chat because it was one tap away.
            Everything sat in time order, mixed with whatever else I sent
            myself.
          </Card>
          <Card color={ORANGE} title="Notepad: the untitled pile">
            Excerpts went into phone notes. Without titles, I had to open
            entries one by one to know what was inside.
          </Card>
          <Card color={BLUE} title="Notion: the tidy attempt">
            Longer notes and links went here. Titles started repeating, so
            scanning for the right page got harder.
          </Card>
        </div>
        <p
          className="border-l-4 pl-5 text-2xl font-medium leading-9 text-white"
          style={{ borderColor: PINK }}
        >
          I had saved the words, but lost the question, the context and the way
          back.
        </p>
        <StudyMediaRow
          items={proofs.map((item) => ({
            ...item,
            caption: item.src.includes("whatsapp")
              ? "WhatsApp self-chat · pasted research"
              : item.src.includes("notepad")
                ? "Phone notepad · saved excerpts"
                : "Notion · saved notes and links",
          }))}
          label="My note archive"
        />
        <H3>The problem, in six moments</H3>
        <StudyMediaRow
          items={story}
          label="The research journey"
          size="large"
        />
      </Section>

      <Section
        title="Other people are asking for this too"
        toc="Community evidence"
      >
        <P>
          I went looking to see whether this was just me. On the OpenAI
          community forum, people were asking for much the same things.
        </P>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card color={PURPLE} title="“Let me mark it”">
            Highlight the part of a reply that matters.
          </Card>
          <Card color={PINK} title="“Let me say why”">
            Attach a short note while the thought is fresh.
          </Card>
          <Card color={BLUE} title="“Take me back”">
            Jump from a saved excerpt to the original answer.
          </Card>
        </div>
        <p className="text-sm text-portfolio-text-muted">
          Themes summarized in my own words. The original posts are below.
        </p>
        <StudyMediaRow
          items={forum.map((item, i) => ({
            ...item,
            caption: "Community request " + (i + 1),
          }))}
          label="Zoom in if text appears blurry"
        />
        <P>
          <a
            className="underline text-[#8299ff]"
            href="https://community.openai.com/t/feature-request-highlight-annotate-and-save-response-excerpts-to-notes/1403286"
            target="_blank"
            rel="noreferrer"
          >
            Read a request on the forum
          </a>
        </P>
      </Section>

      {quotes.length > 0 && (
        <Section title="What people told me" toc="Interviews">
          {quotes.map((q) => (
            <blockquote
              key={q.text}
              className="border-l-2 border-[#8299ff] pl-4"
            >
              <P>“{q.text}”</P>
              <p className="text-sm text-portfolio-text-muted">{q.who}</p>
            </blockquote>
          ))}
        </Section>
      )}

      <Section title="Extensions fill part of the gap" toc="Research">
        <P>
          Several browser extensions already add highlighting or saving to AI
          chats. From their public listings (December 2026, not hands-on
          tested):
        </P>
        <UL>
          <li>
            <strong>AI Chat Highlighter:</strong> colored highlights that stay
            in the conversation.
          </li>
          <li>
            <strong>JumpBack:</strong> saves selected text with a link back to
            the chat.
          </li>
          <li>
            <strong>AI Chat Highlights:</strong> a searchable library with tags
            and export.
          </li>
        </UL>
        <P>
          My concept explores how selection, notes and retrieval could work as
          one built-in flow, with no extension to install.
        </P>
        <H3>What I will test next</H3>
        <UL>
          <li>Can people find a saved passage and explain its context?</li>
          <li>
            How do ChatGPT, Claude, Gemini, Perplexity and Copilot handle
            selecting and saving?
          </li>
          <li>
            Do people understand “ask about this” and “save this” as different
            actions?
          </li>
        </UL>
      </Section>

      <Section
        title="Saving should not interrupt reading"
        toc="Design direction"
      >
        <P>
          My one rule: if saving a line pulls you out of the answer, I have only
          built a fourth notes app. These are the calls I made, and what each
          one costs.
        </P>
        <div className="grid gap-4 sm:grid-cols-2">
          {decisions.map(([color, title, why, cost]) => (
            <Card key={title} color={color} title={title}>
              {why}
              <span className="mt-3 block">
                <strong style={{ color }}>Trade-off:</strong> {cost}
              </span>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Styled to feel native to the chat" toc="Design system">
        <P>
          Dark neutrals inspired by ChatGPT, five highlight colors and a
          separate danger color for destructive actions. Type is 16px body, 14px
          small text and 12px labels.
        </P>
        <P>
          I wanted it to look like it had always been there, so tooltips, color
          menus, note inputs and popovers borrow the chat’s own visual language.
          The color is saved for the highlights, because that is what your eye
          should find.
        </P>
        <div className="grid grid-cols-5 gap-2">
          {[
            ["Blue", BLUE, "Default"],
            ["Green", GREEN],
            ["Pink", PINK],
            ["Purple", PURPLE],
            ["Orange", ORANGE],
          ].map(([name, color, extra]) => (
            <div key={name}>
              <div className="h-20" style={{ background: color }} />
              <p className="mt-2 text-sm text-white">{name}</p>
              <p className="text-xs text-portfolio-text-muted">{extra}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="From selection to saved note" toc="Chat design">
        <P>
          The highlighter sits beside Ask ChatGPT. A default color makes saving
          quick, while other colors separate tips, questions and next steps.
        </P>
        <StudyMediaRow
          items={chat.slice(0, 13)}
          label="Chat interaction states"
        />
        <P>
          Notes stay beside their passage, with a visible 240-character counter.
          Ctrl + Shift + H is the proposed shortcut to hide highlights while
          keeping them saved.
        </P>
      </Section>

      <Section title="Finding it again across chats" toc="Saved library">
        <P>
          My Highlights brings search, color filters, source links, pinning and
          multi-select into one place.
        </P>
        <StudyMediaRow items={chat.slice(13)} label="Library states" />
        <P>
          On touch screens, actions need an explicit menu because there is no
          hover, and removal should offer undo.
        </P>
        <H3>What makes saved text easy to scan</H3>
        <P>
          A readable centered column, soft block tints and a side color bar.
          Lists keep their structure and notes look distinct.
        </P>
      </Section>

      <Section title="Try the prototype" toc="Prototype">
        <P>
          Built in React and Tailwind: text selection, color picker, adding and
          editing notes, the character limit and the saved state.
        </P>
        <a
          href="https://highlights-prototype-plum.vercel.app/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit items-center gap-1 text-sm text-[#9aafff] underline underline-offset-4 hover:text-white"
        >
          Open the live prototype
        </a>
      </Section>

      <Section title="What is still untested" toc="Limits">
        <P>
          This is an independent concept, not affiliated with OpenAI. It comes
          from my own experience and public requests, and has no measured impact
          yet.
        </P>
        <UL>
          <li>
            Selecting, copying and editing notes with keyboard and touch, plus
            contrast and shortcut conflicts.
          </li>
          <li>
            What happens to highlights when a reply is regenerated or a chat is
            deleted.
          </li>
          <li>Private content, tables, code and images.</li>
          <li>
            Retrieval compared with each person’s usual workflow after a week.
          </li>
        </UL>
      </Section>

      <Section title="What I learned" toc="Reflection">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card color={ORANGE} title="The tooltip was the easy part">
            I expected the highlighter to be the whole project. The library took
            more thought, because finding something again depends on context and
            structure.
          </Card>
          <Card color={GREEN} title="My problem is a starting point">
            My frustration got me going, and forum requests showed I was not
            alone. The next step is watching other people try it.
          </Card>
        </div>
      </Section>

      <Section title="Explore the Figma file" toc="Figma design">
        <P>
          High-fidelity screens, components and interaction states (view only).
        </P>
        <div className="relative aspect-video w-full overflow-hidden border border-white/10 bg-[#1b1b1b]">
          <iframe
            title="ChatGPT Highlights high-fidelity Figma design"
            src="https://embed.figma.com/design/5tFAQYV3JfnV0wgv16ZQiM/chat-gpt-case-study?node-id=241-1306&embed-host=share&mode=design&theme=dark"
            className="absolute inset-0 h-full w-full"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </Section>
    </CaseStudyLayout>
  );
}
