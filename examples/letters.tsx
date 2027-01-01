import * as React from "react";
import { ArrowUp, Square } from "lucide-react";
import { Button, IconButton } from "../components/button";
import { Dialog } from "../components/dialog";
import { Textarea, Field } from "../components/field";
import { Popover } from "../components/menu";
import { PageHeader } from "../components/navigation";
import { Notice } from "../components/status";
import { toast } from "../components/toast";
import { MarinaShell, Page } from "./shell";

type Message = { from: "you" | "draft"; text: string };
const first = `Dear skipper,

Winter storage ashore opens on 2 November. Lifting out starts that Monday and runs until Friday 13 November, in order of booking.

The price is €14.20 per metre, per month. That includes the lift, a pressure wash and propping. Power in the yard is metered.

To keep your place, reply by 18 September with the week that suits you. After that date we offer spaces to visiting boats.

Edda Marsh
Saltmere Marina`;
const shorter = `Dear skipper,

Winter storage ashore opens on 2 November, at €14.20 per metre, per month. The lift, pressure wash and propping are included.

Reply by 18 September with the week that suits you, between 2 and 13 November.

Edda Marsh
Saltmere Marina`;
const countWords = (text: string) => (text.trim() ? text.trim().split(/\s+/).length : 0);
const missing = ["Morwenna Pike, Little Auk", "Yusuf Demir, Marram", "Bea Whitlock, Curlew"];

export function LettersScreen() {
  const [messages, setMessages] = React.useState<Message[]>([
    { from: "you", text: "Write to season berth holders about winter storage. Use last year's letter and this year's prices." },
    { from: "draft", text: "Drafted from the October 2025 letter. I changed the dates and the price, which rose from €13.60 to €14.20 per metre." },
  ]);
  const [letter, setLetter] = React.useState(first);
  const [previous, setPrevious] = React.useState<string>();
  const [prompt, setPrompt] = React.useState("");
  const [writing, setWriting] = React.useState(false);
  const [confirming, setConfirming] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setInterval>>(undefined);
  React.useEffect(() => () => clearInterval(timer.current), []);

  const stop = (note = "Stopped. The letter keeps what was written so far.") => {
    clearInterval(timer.current);
    setWriting(false);
    setMessages((current) => [...current, { from: "draft", text: note }]);
  };
  const ask = (text: string) => {
    if (!text.trim() || writing) return;
    setMessages((current) => [...current, { from: "you", text: text.trim() }]);
    setPrompt("");
    if (!/short/i.test(text)) return setMessages((current) => [...current, { from: "draft", text: "This example can only shorten the letter. Ask for a shorter version, or edit the letter directly." }]);
    setPrevious(letter);
    setLetter("");
    setWriting(true);
    let length = 0;
    timer.current = setInterval(() => {
      length += 6;
      setLetter(shorter.slice(0, length));
      if (length >= shorter.length) stop(`Cut from ${countWords(letter)} words to ${countWords(shorter)}. It no longer says that unclaimed spaces go to visiting boats.`);
    }, 24);
  };

  return (
    <MarinaShell>
      <Page>
        <PageHeader
          title="Winter storage letter"
          description={sent ? "Sent to 18 berth holders today at 10:42." : "Draft for 21 season berth holders."}
          actions={<Button disabled={writing || sent || !letter.trim()} onClick={() => setConfirming(true)}>{sent ? "Sent" : "Review and send"}</Button>}
        />
        <div className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section aria-label="Letter" className="grid gap-4">
            {!sent && <Notice tone="warning" title="3 people have no email address" action={<Popover align="end" title="No email address" trigger={<Button size="sm" variant="secondary">See who</Button>}><ul className="grid gap-2">{missing.map((name) => <li key={name}>{name}</li>)}</ul><p className="mt-3 text-muted">Print their letters, or add an address to the boat's record.</p></Popover>}>They won't get this letter unless you print it.</Notice>}
            <Field label="Letter">
              <Textarea aria-busy={writing} readOnly={writing || sent} value={letter} onChange={(event) => setLetter(event.target.value)} rows={17} className="p-5 text-md leading-relaxed sm:p-8" />
            </Field>
            <div className="flex min-h-8 flex-wrap items-center gap-x-4 gap-y-2 text-muted">
              <span className="tabular-nums">{countWords(letter)} words</span>
              <span>Price from Tariffs 2026</span>
              {previous && !writing && !sent && <Button variant="ghost" size="sm" onClick={() => { setLetter(previous); setPrevious(letter); }}>Swap with previous version</Button>}
            </div>
          </section>
          <section aria-labelledby="changes" className="grid gap-4 lg:border-l lg:border-line lg:pl-8">
            <h2 id="changes" className="text-md font-semibold">Changes</h2>
            <ol aria-live="polite" className="grid gap-4">
              {messages.map((message, index) => (
                <li key={index} className={message.from === "you" ? "justify-self-end rounded-md bg-sunken px-3 py-2" : "text-fg"}>
                  <span className="sr-only">{message.from === "you" ? "You: " : "Drafting assistant: "}</span>{message.text}
                </li>
              ))}
            </ol>
            {writing ? (
              <Button variant="secondary" onClick={() => stop()}><Square aria-hidden="true" className="fill-current" />Stop writing</Button>
            ) : (
              !sent && (
                <form onSubmit={(event) => { event.preventDefault(); ask(prompt); }} className="grid gap-3">
                  {!previous && <Button variant="secondary" size="sm" className="justify-self-start" onClick={() => ask("Make it shorter")}>Make it shorter</Button>}
                  <div className="relative">
                    <Field label={<span className="sr-only">Ask for a change</span>}><Textarea rows={2} placeholder="Ask for a change" value={prompt} onChange={(event) => setPrompt(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) { event.preventDefault(); ask(prompt); } }} className="resize-none pr-14" /></Field>
                    <IconButton type="submit" label="Send request" variant="primary" size="sm" className="absolute right-2 bottom-2"><ArrowUp aria-hidden="true" /></IconButton>
                  </div>
                </form>
              )
            )}
          </section>
        </div>
      </Page>
      <Dialog open={confirming} onOpenChange={setConfirming} title="Send to 18 berth holders?" description="Emails go out now and can't be recalled." footer={<><Button variant="secondary" onClick={() => setConfirming(false)}>Keep editing</Button><Button onClick={() => { setConfirming(false); setSent(true); toast({ title: "18 emails sent" }); }}>Send 18 emails</Button></>}>
        <div className="grid gap-4">
          <p className="max-h-52 overflow-y-auto rounded-md bg-sunken p-4 whitespace-pre-line" tabIndex={0} role="region" aria-label="Letter text">{letter}</p>
          <p>{missing.length} people have no email address and are left out.</p>
        </div>
      </Dialog>
    </MarinaShell>
  );
}
