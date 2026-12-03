import test from 'node:test';
import assert from 'node:assert/strict';
import type { Application, Task } from '../shared/types';
import { buildPriorityItems, summarizePriority } from '../client/src/priority';

function app(id: number, status: Application['status'], deadline = ''): Application {
  return {
    id,
    company: 'Fictional Studio',
    role: 'Frontend Intern',
    location: '',
    status,
    deadline,
    workMode: 'remote',
    notes: '',
    url: '',
    appliedOn: '',
    version: 1,
    createdAt: '',
    updatedAt: '',
  };
}
function task(id: number, applicationId: number, dueDate = '', completed = false): Task {
  return { id, applicationId, title: `Work ${id}`, dueDate, completed, createdAt: '' };
}

test('priorities mix saved deadlines and pending tasks, excluding completed or closed work', () => {
  const result = buildPriorityItems(
    [
      app(1, 'saved', '2030-04-04'),
      app(2, 'applied', '2030-04-01'),
      app(3, 'closed', '2030-04-01'),
    ],
    [
      task(6, 2, '2030-04-04'),
      task(5, 2, '2030-04-04'),
      task(4, 1),
      task(3, 1, '2030-04-02'),
      task(2, 1, '2030-04-01', true),
      task(1, 3, '2030-04-01'),
      task(7, 99, '2030-04-01'),
    ],
  );
  assert.deepEqual(
    result.map((item) => (item.kind === 'deadline' ? 'deadline' : item.task.id)),
    [3, 'deadline', 5, 6, 4],
  );
});

test('the seven-day count separates overdue dates, undated tasks and dates beyond the window', () => {
  const active = app(1, 'interview');
  const dates = ['', '2030-12-28', '2030-12-29', '2031-01-04', '2031-01-05'];
  const items = buildPriorityItems(
    [active],
    dates.map((date, i) => task(i + 1, 1, date)),
  );
  assert.deepEqual(summarizePriority(items, '2030-12-29'), { overdue: 1, thisWeek: 2 });
  assert.deepEqual(summarizePriority([], '2030-12-29'), { overdue: 0, thisWeek: 0 });
});
