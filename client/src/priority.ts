import type { Application, Task } from '../../shared/types';

export type PriorityItem = { application: Application; date: string } & (
  { kind: 'deadline' } | { kind: 'task'; task: Task }
);

/** Upcoming decisions and unfinished work; completed or closed work stays in its original view. */
export function buildPriorityItems(
  applications: readonly Application[],
  tasks: readonly Task[],
): PriorityItem[] {
  const active = new Map(
    applications.filter(({ status }) => status !== 'closed').map((item) => [item.id, item]),
  );
  const items: PriorityItem[] = [];
  for (const application of active.values()) {
    if (application.status === 'saved' && application.deadline) {
      items.push({ kind: 'deadline', application, date: application.deadline });
    }
  }
  for (const task of tasks) {
    const application = active.get(task.applicationId);
    if (application && !task.completed) {
      items.push({ kind: 'task', application, task, date: task.dueDate });
    }
  }
  return items.sort((a, b) => {
    if (a.date !== b.date) {
      if (!a.date) return 1;
      if (!b.date) return -1;
      return a.date < b.date ? -1 : 1;
    }
    if (a.kind !== b.kind) return a.kind === 'deadline' ? -1 : 1;
    return a.kind === 'task' && b.kind === 'task'
      ? a.task.id - b.task.id
      : a.application.id - b.application.id;
  });
}

/** Calendar-day arithmetic in UTC avoids daylight-saving gaps. Today's local date is supplied. */
export function summarizePriority(items: readonly PriorityItem[], date: string) {
  const end = new Date(`${date}T00:00:00Z`);
  end.setUTCDate(end.getUTCDate() + 6);
  const last = end.toISOString().slice(0, 10);
  let overdue = 0;
  let thisWeek = 0;
  for (const item of items) {
    if (!item.date) continue;
    if (item.date < date) overdue++;
    else if (item.date <= last) thisWeek++;
  }
  return { overdue, thisWeek };
}
