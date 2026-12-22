import FeatureCard from "@/components/FeatureCard";
import Header from "@/components/Header";
import { AuthActions } from "@/components/landing/AuthActions";
import { CallMock, ChatMock, NewChatMock } from "@/components/landing/Mockups";
import {
  ArrowDownWideNarrow,
  Check,
  Globe,
  KeyRound,
  Lock,
  LogIn,
  MessageCircle,
  MessagesSquare,
  Server,
  ShieldCheck,
  SmilePlus,
  UserSearch,
  Users,
  Video,
} from "lucide-react";
import Link from "next/link";

const REPO_URL = "https://github.com/Krigoy/Beam";

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
        <Check className="size-3 text-primary" aria-hidden />
      </span>
      <span>{children}</span>
    </li>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-lg text-pretty text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

const steps = [
  {
    icon: LogIn,
    title: "Sign in",
    text: "Create an account or sign in with Clerk. Your name, email and picture are added to Beam's people directory so others can find you.",
  },
  {
    icon: UserSearch,
    title: "Start a chat",
    text: "Press Start New Chat and search by name or email. Pick one person for a direct chat, or several for a group, and give the group a name if you like.",
  },
  {
    icon: Video,
    title: "Call and invite",
    text: "Press Video Call in any chat. While you wait, copy the call link and send it to whoever should join. They sign in and join from the link.",
  },
];

const moreFeatures = [
  {
    icon: MessageCircle,
    title: "Real-time messages",
    description:
      "New messages and chat updates arrive as they are sent, without refreshing the page.",
  },
  {
    icon: MessagesSquare,
    title: "Threads",
    description:
      "Reply to a single message in a thread so side conversations don't take over the chat.",
  },
  {
    icon: SmilePlus,
    title: "Reactions",
    description:
      "React to messages in a chat, and send reactions during a video call.",
  },
  {
    icon: ArrowDownWideNarrow,
    title: "Latest first",
    description:
      "Your chat list is sorted by the most recent message, so active conversations stay on top.",
  },
  {
    icon: Users,
    title: "No duplicate chats",
    description:
      "Starting a chat with someone you already talk to opens your existing conversation instead of a new one.",
  },
  {
    icon: Globe,
    title: "Runs in the browser",
    description:
      "Beam is a web app: open it, sign in and start talking. There is nothing to install.",
  },
];

const security = [
  {
    icon: Lock,
    title: "Signed-in pages only",
    text: "Every page of the app sits behind a Clerk session. Visitors who aren't signed in are asked to sign in first.",
  },
  {
    icon: KeyRound,
    title: "Access tokens made on the server",
    text: "Chat and call tokens are created on the server for the user in the current session. The browser cannot ask for a token for anyone else.",
  },
  {
    icon: Server,
    title: "The secret key stays on the server",
    text: "The key that signs those tokens is only read by server code and is never sent to the browser.",
  },
  {
    icon: ShieldCheck,
    title: "A directory for members",
    text: "Only signed-in users can search people by name or email, and each user can only change their own profile.",
  },
];

const stack = [
  { name: "Next.js", href: "https://nextjs.org" },
  { name: "Clerk", href: "https://clerk.com" },
  { name: "Convex", href: "https://convex.dev" },
  { name: "Stream", href: "https://getstream.io" },
];

export default function Home() {
  return (
    <div className="overflow-x-clip">
      <Header />

      <main>
        {/* Hero */}
        <section className="relative px-4 pt-14 pb-20 sm:px-6 sm:pt-20 lg:pb-28">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] bg-gradient-to-b from-blue-50 via-indigo-50/60 to-transparent dark:from-blue-950/30 dark:via-indigo-950/20"
          />
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-14">
            <div className="max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-3 py-1 text-sm text-muted-foreground">
                <span className="size-1.5 rounded-full bg-blue-600" aria-hidden />
                Chat and video calls in one web app
              </p>
              <h1 className="mt-6 text-[clamp(2.4rem,8vw,4.5rem)] leading-[1.05] font-bold tracking-tight text-balance">
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-purple-400 dark:to-indigo-400">
                  Message anyone.
                </span>
                <br />
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent dark:from-purple-400 dark:to-pink-400">
                  Call them in one click.
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
                Beam is a Telegram-style messenger for one-to-one and group
                chats. Start a video call from any conversation, share your
                screen, and send the call link to anyone who isn&apos;t there
                yet.
              </p>
              <div className="mt-8">
                <AuthActions />
              </div>
              <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-1.5">
                  <Check className="size-4 text-primary" aria-hidden />
                  Sign in with Clerk
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="size-4 text-primary" aria-hidden />
                  Messaging and calls on Stream
                </li>
                <li className="flex items-center gap-1.5">
                  <Check className="size-4 text-primary" aria-hidden />
                  Nothing to install
                </li>
              </ul>
            </div>

            <div className="w-full max-w-4xl">
              <ChatMock />
              <p className="mt-3 text-center text-xs text-muted-foreground">
                Illustration of the chat screen. Names and messages are
                examples.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="scroll-mt-16 border-t bg-muted/30 px-4 py-20 sm:px-6 lg:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Features"
              title="Everything you need to stay connected"
              description="One-to-one chats, group chats and video calls, in a single app."
            />

            <div className="mt-16 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  Find people and start a chat
                </h3>
                <p className="mt-3 text-muted-foreground">
                  Everyone who signs in is listed in Beam&apos;s directory.
                  Search as you type and add people to the chat.
                </p>
                <ul className="mt-6 space-y-3 text-sm sm:text-base">
                  <CheckItem>Search people by name or email.</CheckItem>
                  <CheckItem>
                    Pick one person for a direct chat, or several for a group
                    chat.
                  </CheckItem>
                  <CheckItem>
                    Name the group, or leave it blank to use a default name.
                  </CheckItem>
                  <CheckItem>
                    Leave any chat or group when you&apos;re done; Beam asks
                    first.
                  </CheckItem>
                </ul>
              </div>
              <div className="mx-auto w-full max-w-md">
                <NewChatMock />
              </div>
            </div>

            <div className="mt-20 grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="lg:order-2">
                <h3 className="text-2xl font-semibold tracking-tight">
                  Turn any chat into a video call
                </h3>
                <p className="mt-3 text-muted-foreground">
                  Every chat has a Video Call button. The call opens in its own
                  page, with the controls you expect.
                </p>
                <ul className="mt-6 space-y-3 text-sm sm:text-base">
                  <CheckItem>
                    Turn your microphone and camera on or off.
                  </CheckItem>
                  <CheckItem>Share your screen and send reactions.</CheckItem>
                  <CheckItem>
                    Waiting alone? Copy the call link and send it to others.
                  </CheckItem>
                  <CheckItem>
                    Clear joining and reconnecting screens, and a Retry button
                    if a call fails to start.
                  </CheckItem>
                </ul>
              </div>
              <div className="w-full lg:order-1">
                <CallMock />
              </div>
            </div>

            <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {moreFeatures.map((f) => (
                <FeatureCard key={f.title} {...f} />
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="scroll-mt-16 border-t px-4 py-20 sm:px-6 lg:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="How it works"
              title="From sign-in to a call in three steps"
              description="No setup beyond an account. Chats and calls happen right in the browser."
            />
            <ol className="mt-14 grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="relative rounded-xl border bg-card p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                      {i + 1}
                    </span>
                    <s.icon className="size-5 text-muted-foreground" aria-hidden />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Security */}
        <section
          id="security"
          className="scroll-mt-16 border-t bg-muted/30 px-4 py-20 sm:px-6 lg:py-28"
        >
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Security and privacy"
              title="Your account, your conversations"
              description="Sign-in is handled by Clerk, and access to chats and calls is granted by the server for the person who is signed in."
            />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:gap-6">
              {security.map((s) => (
                <div key={s.title} className="flex gap-4 rounded-xl border bg-card p-6">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <s.icon className="size-5 text-primary" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {s.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-muted-foreground">
              Messages and calls are delivered and stored by{" "}
              <a
                href="https://getstream.io"
                className="font-medium text-foreground underline underline-offset-4"
              >
                Stream
              </a>{" "}
              over encrypted connections. Beam does not add end-to-end
              encryption.
            </p>
          </div>
        </section>

        {/* Final call to action */}
        <section className="border-t px-4 py-20 sm:px-6 lg:py-28">
          <div className="mx-auto max-w-4xl rounded-2xl border bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 px-6 py-14 text-center sm:px-12 dark:from-blue-950/30 dark:via-indigo-950/20 dark:to-purple-950/30">
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Start your first conversation
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-pretty text-muted-foreground">
              Create an account, find someone by name or email and say hello.
              When typing isn&apos;t enough, start a call.
            </p>
            <div className="mt-8">
              <AuthActions />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-muted/30">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="font-medium uppercase tracking-widest">
              Beam
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Real-time chat and video calls in the browser. A personal
              project; the source is on GitHub.
            </p>
          </div>

          <nav aria-label="On this page">
            <h2 className="text-sm font-semibold">On this page</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="#features" className="hover:text-foreground">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-foreground">How it works</a></li>
              <li><a href="#security" className="hover:text-foreground">Security</a></li>
            </ul>
          </nav>

          <nav aria-label="Project">
            <h2 className="text-sm font-semibold">Project</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href={REPO_URL} className="hover:text-foreground">Source code on GitHub</a></li>
              <li><a href={`${REPO_URL}#readme`} className="hover:text-foreground">README and setup</a></li>
              <li><a href={`${REPO_URL}/issues`} className="hover:text-foreground">Report an issue</a></li>
            </ul>
          </nav>

          <nav aria-label="Built with">
            <h2 className="text-sm font-semibold">Built with</h2>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {stack.map((s) => (
                <li key={s.name}>
                  <a href={s.href} className="hover:text-foreground">{s.name}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-t">
          <p className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted-foreground sm:px-6">
            Beam is a demo project and is not affiliated with Telegram, or with
            the services it is built on.
          </p>
        </div>
      </footer>
    </div>
  );
}
