import {
  Check,
  Copy,
  LogOut,
  Mic,
  MonitorUp,
  PhoneOff,
  Search,
  Send,
  SmilePlus,
  ThumbsUp,
  Video,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Illustrations of Beam's signed-in screens, drawn with the same labels and
 * layout as the real components (app-sidebar, dashboard/page, NewChatDialog,
 * video-call/[id]/page). Names and messages are placeholders.
 */

function Avatar({
  initials,
  className,
}: {
  initials: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white",
        className
      )}
    >
      {initials}
    </span>
  );
}

function Frame({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure
      role="img"
      aria-label={label}
      className={cn(
        "relative w-full overflow-hidden rounded-xl border bg-card text-left text-card-foreground shadow-xl shadow-black/5 dark:shadow-black/30",
        className
      )}
    >
      <div className="flex h-8 items-center gap-1.5 border-b bg-muted/60 px-3">
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="size-2.5 rounded-full bg-foreground/15" />
        <span className="ml-3 truncate rounded bg-background/80 px-2 py-0.5 text-[10px] text-muted-foreground">
          beam-chat.vercel.app/dashboard
        </span>
      </div>
      {children}
    </figure>
  );
}

const chats = [
  { name: "Priya", initials: "P", color: "bg-blue-600", last: "Sounds good, calling now", active: true },
  { name: "Weekend plans", initials: "WP", color: "bg-purple-600", last: "Sam: I'll bring the map" },
  { name: "Sam", initials: "S", color: "bg-pink-600", last: "See you there" },
  { name: "Design review", initials: "DR", color: "bg-indigo-600", last: "Uploaded the new version" },
];

/** The main chat screen: sidebar of conversations + an open chat. */
export function ChatMock() {
  return (
    <Frame label="Illustration of the Beam chat screen: a list of conversations on the left and an open chat with Video Call and Leave Chat buttons">
      <div className="flex h-[clamp(20rem,42vw,26rem)]">
        {/* Sidebar */}
        <div className="hidden w-[38%] max-w-60 shrink-0 flex-col gap-2 border-r bg-muted/30 p-3 sm:flex">
          <div className="rounded-lg bg-card p-2 shadow-xs">
            <p className="text-[10px] text-muted-foreground">Welcome Back</p>
            <p className="text-xs font-semibold">Alex Rivera</p>
          </div>
          <span className="rounded-md border bg-background py-1.5 text-center text-xs font-medium">
            Start New Chat
          </span>
          <ul className="flex flex-col gap-1">
            {chats.map((c) => (
              <li
                key={c.name}
                className={cn(
                  "flex items-center gap-2 rounded-lg p-1.5",
                  c.active && "bg-accent"
                )}
              >
                <Avatar initials={c.initials} className={c.color} />
                <span className="min-w-0">
                  <span className="block truncate text-xs font-medium">
                    {c.name}
                  </span>
                  <span
                    className={cn(
                      "block truncate text-[10px]",
                      c.active ? "text-foreground/70" : "text-muted-foreground"
                    )}
                  >
                    {c.last}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Conversation */}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-center justify-between gap-2 border-b px-3 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <Avatar initials="P" className="bg-blue-600" />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold">Priya</p>
                <p className="text-[10px] text-muted-foreground">2 members</p>
              </div>
            </div>
            <div className="flex shrink-0 gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-md border bg-background px-2 py-1 text-[10px] font-medium">
                <Video className="size-3" aria-hidden />
                Video Call
              </span>
              <span className="hidden items-center gap-1 rounded-md border bg-background px-2 py-1 text-[10px] font-medium text-red-600 min-[400px]:inline-flex dark:text-red-400">
                <LogOut className="size-3" aria-hidden />
                Leave Chat
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-end gap-2.5 overflow-hidden px-3 py-3 text-xs">
            <p className="mx-auto hidden rounded-full bg-muted px-2.5 py-0.5 text-[10px] text-foreground/70 sm:block">
              Today
            </p>
            <p className="ml-auto hidden max-w-[75%] rounded-2xl rounded-br-sm bg-blue-100 px-3 py-2 text-blue-950 sm:block dark:bg-blue-900/60 dark:text-blue-50">
              Morning! I sent the draft over last night.
            </p>
            <div className="flex items-end gap-2">
              <Avatar initials="P" className="size-6 bg-blue-600 text-[9px]" />
              <div className="max-w-[75%]">
                <p className="rounded-2xl rounded-bl-sm bg-muted px-3 py-2">
                  Did you get a chance to look at the draft?
                </p>
                <p className="mt-1 pl-1 text-[10px] font-medium text-blue-700 dark:text-blue-300">
                  2 replies
                </p>
              </div>
            </div>
            <div className="ml-auto max-w-[75%]">
              <p className="rounded-2xl rounded-br-sm bg-blue-100 px-3 py-2 text-blue-950 dark:bg-blue-900/60 dark:text-blue-50">
                Yes! Easier to talk it through. Video call?
              </p>
              <p className="mt-1 flex justify-end">
                <span className="inline-flex items-center gap-1 rounded-full border bg-background px-1.5 py-0.5 text-[10px]">
                  <ThumbsUp className="size-3" aria-hidden /> 1
                </span>
              </p>
            </div>
            <div className="flex items-end gap-2">
              <Avatar initials="P" className="size-6 bg-blue-600 text-[9px]" />
              <p className="max-w-[75%] rounded-2xl rounded-bl-sm bg-muted px-3 py-2">
                Sounds good, calling now
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 border-t px-3 py-2">
            <span className="flex-1 truncate rounded-full border bg-background px-3 py-1.5 text-[11px] text-muted-foreground">
              Type your message
            </span>
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-blue-600 text-white">
              <Send className="size-3.5" aria-hidden />
            </span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/** The "Start a New Chat" dialog with a search and two people picked. */
export function NewChatMock() {
  const picked = [
    { name: "Priya Shah", email: "priya@example.com", initials: "PS", color: "bg-blue-600" },
    { name: "Sam Lee", email: "sam@example.com", initials: "SL", color: "bg-pink-600" },
  ];
  return (
    <figure
      role="img"
      aria-label="Illustration of the Start a New Chat dialog: searching people by name or email, two people selected and a group name entered"
      className="w-full overflow-hidden rounded-xl border bg-card p-4 text-left text-card-foreground shadow-xl shadow-black/5 sm:p-5 dark:shadow-black/30"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-base font-semibold">Start a New Chat</p>
          <p className="text-xs text-muted-foreground">
            Search for users to start a conversation with
          </p>
        </div>
        <X className="size-4 text-muted-foreground" aria-hidden />
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-md border bg-background px-3 py-2.5 text-sm">
        <Search className="size-4 text-muted-foreground" aria-hidden />
        <span className="flex-1">sam</span>
        <X className="size-3.5 text-muted-foreground" aria-hidden />
      </div>
      <div className="mt-2 rounded-lg border bg-card p-1 shadow-sm">
        <div className="flex items-center gap-3 rounded-md bg-accent px-3 py-2">
          <Avatar initials="SL" className="bg-pink-600" />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">Sam Lee</p>
            <p className="truncate text-xs text-foreground/70">sam@example.com</p>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm font-medium">Selected Users (2)</p>
      <ul className="mt-2 space-y-2">
        {picked.map((u) => (
          <li
            key={u.email}
            className="flex items-center justify-between gap-2 rounded-lg border bg-muted/50 p-2"
          >
            <span className="flex min-w-0 items-center gap-2">
              <Avatar initials={u.initials} className={cn("size-6 text-[9px]", u.color)} />
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{u.name}</span>
                <span className="block truncate text-xs text-muted-foreground">{u.email}</span>
              </span>
            </span>
            <X className="size-4 shrink-0 text-muted-foreground" aria-hidden />
          </li>
        ))}
      </ul>

      <p className="mt-4 text-sm font-medium">Group Name (Optional)</p>
      <p className="mt-2 rounded-md border bg-background px-3 py-2 text-sm">
        Weekend plans
      </p>

      <div className="mt-5 flex flex-wrap justify-end gap-2">
        <span className="rounded-md border bg-background px-4 py-2 text-sm font-medium">
          Cancel
        </span>
        <span className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
          Create Group Chat (3 members)
        </span>
      </div>
    </figure>
  );
}

/** A call with only you in it: the invite overlay over the call controls. */
export function CallMock() {
  return (
    <figure
      role="img"
      aria-label="Illustration of a Beam video call waiting for others: an invite card with the call link and a Copy Link button, above the call controls"
      className="relative w-full overflow-hidden rounded-xl border bg-neutral-950 text-left shadow-xl shadow-black/10"
    >
      <div className="relative flex h-[clamp(23rem,40vw,25rem)] items-center justify-center px-4 pt-4 pb-20">
        {/* Speaker tile behind the overlay */}
        <div className="absolute inset-4 bottom-20 rounded-lg bg-gradient-to-br from-neutral-800 to-neutral-900">
          <span className="absolute bottom-2 left-2 rounded bg-black/50 px-2 py-0.5 text-[10px] text-white">
            Alex Rivera (You)
          </span>
        </div>
        <div className="absolute inset-0 bg-black/50" />

        {/* Waiting overlay, as in video-call/[id]/page.tsx */}
        <div className="relative w-full max-w-sm rounded-2xl bg-white p-5 text-center text-gray-900 shadow-2xl">
          <span className="mx-auto flex size-11 items-center justify-center rounded-full bg-blue-100">
            <Copy className="size-5 text-blue-600" aria-hidden />
          </span>
          <p className="mt-3 text-lg font-bold">Waiting for others to join</p>
          <p className="mt-1 text-xs text-gray-600">
            Share this link with others to invite them to the call
          </p>
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 p-2.5">
            <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-gray-700">
              beam-chat.vercel.app/dashboard/video-call/…
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-700 px-2.5 py-1.5 text-[11px] font-medium text-white">
              <Check className="size-3" aria-hidden />
              Copied!
            </span>
          </div>
        </div>

        {/* Call controls */}
        <div className="absolute inset-x-0 bottom-0 flex justify-center gap-2 bg-black/40 py-3 backdrop-blur-md">
          {[Mic, Video, SmilePlus, MonitorUp].map((Icon, i) => (
            <span
              key={i}
              className="inline-flex size-9 items-center justify-center rounded-full bg-white/15 text-white"
            >
              <Icon className="size-4" aria-hidden />
            </span>
          ))}
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-red-600 text-white">
            <PhoneOff className="size-4" aria-hidden />
          </span>
        </div>
      </div>
    </figure>
  );
}
