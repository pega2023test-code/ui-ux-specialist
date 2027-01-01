import * as React from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Button, buttonClass } from "../components/button";
import { LineChart } from "../components/chart";
import { EmptyState } from "../components/content";
import { PageHeader } from "../components/navigation";
import { StatusLabel } from "../components/status";
import { toast } from "../components/toast";
import { berths, clock, movements, now, shutWindows, tide } from "./data";
import { MarinaShell, Page } from "./shell";

type Task = { id: string; title: string; detail: string; action: string; done: string };

export function TodayScreen() {
  const marguerite = movements.find((movement) => movement.boat.name === "Marguerite")!;
  const needed = marguerite.boat.draught + 0.3;
  const shut = shutWindows(needed)[0]!;
  const reopen = Math.ceil(shut.to * 4) / 4;
  const [moved, setMoved] = React.useState(false);
  const [all] = React.useState<Task[]>(() => [
    { id: "tide", title: `Marguerite can't enter at ${clock(marguerite.time)}`, detail: `She needs ${needed.toFixed(1)} m over the sill. The entrance is too shallow until ${clock(shut.to)}.`, action: `Move to ${clock(reopen)}`, done: `Marguerite moved to ${clock(reopen)}` },
    { id: "power", title: "Shore power is still on at A2", detail: "Little Auk left at 09:15. The meter has run 1.4 kWh since.", action: "Mark as checked", done: "A2 marked as checked" },
    { id: "papers", title: "Aurelie has no insurance on file", detail: "She arrives at 16:45. Ask Mireille Stassen for this season's certificate.", action: "Request papers", done: "Request sent to Mireille Stassen" },
  ]);
  const [tasks, setTasks] = React.useState(all);
  const resolve = (task: Task) => {
    setTasks((current) => current.filter((item) => item !== task));
    if (task.id === "tide") setMoved(true);
    toast({ title: task.done, action: { label: "Undo", onClick: () => { setTasks((current) => all.filter((item) => item === task || current.includes(item))); if (task.id === "tide") setMoved(false); } } });
  };
  const schedule = movements.map((movement) => (movement === marguerite && moved ? { ...movement, time: reopen } : movement)).sort((a, b) => a.time - b.time);
  const taken = berths.filter((berth) => berth.state === "occupied" || berth.state === "arriving").length;

  return (
    <MarinaShell attention={tasks.length}>
      <Page>
        <PageHeader title="Thursday 14 May" description="Wind south-west 12 knots, easing by evening." actions={<a href="#/examples/booking" className={buttonClass()}>New booking</a>} />
        <div className="grid gap-x-12 gap-y-10 xl:grid-cols-[minmax(0,1fr)_19rem]">
          <div className="grid content-start gap-10">
            <section aria-labelledby="needs">
              <h2 id="needs" className="border-b border-line-strong pb-3 text-md font-semibold">{tasks.length ? `${tasks.length} ${tasks.length === 1 ? "thing needs" : "things need"} you` : "Nothing needs you"}</h2>
              {tasks.length ? (
                <ul className="divide-y divide-line">
                  {tasks.map((task, index) => (
                    <li key={task.id} className="flex flex-wrap items-center gap-x-6 gap-y-3 py-4">
                      <div className="min-w-0 flex-1 basis-72">
                        <p className="font-medium">{task.title}</p>
                        <p className="text-muted">{task.detail}</p>
                      </div>
                      <Button variant="secondary" className={index === 0 && task.id === "tide" ? "border-line-control" : undefined} onClick={() => resolve(task)}>{task.action}</Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState title="All clear" className="py-6">New problems appear here as soon as they affect a boat today.</EmptyState>
              )}
            </section>
            <section aria-labelledby="tide">
              <h2 id="tide" className="text-md font-semibold">Deep boats can't enter from {clock(shut.from)} to {clock(shut.to)}</h2>
              <p className="mb-4 text-muted">Depth over the entrance sill, with today's arrivals. Low water is at 13:23.</p>
              <LineChart
                label="Depth over the entrance sill"
                points={tide}
                xTicks={[6, 9, 12, 15, 18, 21, 24]}
                yTicks={[0, 2, 4, 6]}
                formatX={clock}
                formatY={(value) => `${Number(value.toFixed(1))} m`}
                threshold={{ y: needed, label: `Marguerite needs ${needed.toFixed(1)} m` }}
                now={{ x: now, label: "Now" }}
                markers={schedule.filter((movement) => movement.kind === "arrival").map((movement) => ({ x: movement.time, label: `${movement.boat.name} arrives`, tone: movement.boat === marguerite.boat && !moved ? "danger" : "default" }))}
              />
            </section>
          </div>
          <aside className="grid content-start gap-10 sm:max-xl:grid-cols-2">
            <section aria-labelledby="movements">
              <h2 id="movements" className="border-b border-line-strong pb-3 text-md font-semibold">Arrivals and departures</h2>
              <ol className="divide-y divide-line">
                {schedule.map((movement) => {
                  const late = movement.boat === marguerite.boat && !moved;
                  const done = movement.status === "done";
                  return (
                    <li key={movement.boat.name + movement.kind} className="grid grid-cols-[3.25rem_1fr_auto] items-baseline gap-x-2 py-3">
                      <span className={done ? "text-muted tabular-nums" : "font-medium tabular-nums"}>{clock(movement.time)}</span>
                      <span className="grid">
                        <span className={done ? "text-muted" : "font-medium"}>{movement.boat.name}</span>
                        {late ? <StatusLabel tone="danger">Too shallow</StatusLabel> : <span className="text-muted">{done ? "Left" : movement.kind === "arrival" ? `${movement.boat.length} m, ${movement.boat.owner}` : "Leaving"}</span>}
                      </span>
                      <span className="flex items-center gap-1 text-muted">
                        {movement.kind === "arrival" ? <ArrowDownLeft aria-hidden="true" className="size-3.5" /> : <ArrowUpRight aria-hidden="true" className="size-3.5" />}
                        <span className="sr-only">{movement.kind === "arrival" ? "to" : "from"} </span>{movement.berth}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </section>
            <section aria-labelledby="tonight">
              <h2 id="tonight" className="border-b border-line-strong pb-3 text-md font-semibold">Tonight</h2>
              <p className="pt-3"><span className="text-2xl font-semibold tabular-nums">{taken}</span> <span className="text-muted">of {berths.length} berths taken or booked</span></p>
              <p className="pt-3"><a href="#/examples/berths" className="font-medium underline decoration-line-control underline-offset-4 hover:decoration-current">See the {berths.filter((berth) => berth.state === "free").length} free berths</a></p>
            </section>
          </aside>
        </div>
      </Page>
    </MarinaShell>
  );
}
