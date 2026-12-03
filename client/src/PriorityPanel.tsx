import { useState } from 'react';
import { ArrowRight, CalendarDays, Check } from 'lucide-react';
import type { Application, Task } from '../../shared/types';
import { TaskItem } from './components';
import type { PriorityItem } from './priority';
import { daysUntil, dueLabel } from './utils';

const batch = 5;

export function PriorityPanel({
  items,
  onOpen,
  onToggle,
  onTasks,
  busy,
}: {
  items: readonly PriorityItem[];
  onOpen: (item: Application) => void;
  onToggle: (task: Task) => void;
  onTasks: () => void;
  busy: boolean;
}) {
  const [limit, setLimit] = useState(batch);
  return (
    <section className="panel priority-panel" aria-labelledby="priority-heading">
      <div className="section-heading">
        <div>
          <h2 id="priority-heading">Việc ưu tiên</h2>
          <p>Hạn nộp hồ sơ và việc chưa hoàn thành, theo ngày.</p>
        </div>
        <span className="number-pill" aria-label={`${items.length} mục ưu tiên`}>
          {items.length}
        </span>
      </div>
      {items.length ? (
        <ul className="priority-list" aria-label="Các mục ưu tiên">
          {items.slice(0, limit).map((item) => (
            <li
              key={
                item.kind === 'task' ? `task-${item.task.id}` : `deadline-${item.application.id}`
              }
            >
              {item.kind === 'task' ? (
                <TaskItem
                  task={item.task}
                  application={item.application}
                  onToggle={onToggle}
                  onOpen={onOpen}
                  busy={busy}
                />
              ) : (
                <div className="task-row priority-deadline">
                  <span className="priority-icon" aria-hidden="true">
                    <CalendarDays size={14} />
                  </span>
                  <div className="task-copy">
                    <span>Hạn ứng tuyển</span>
                    <button className="task-company" onClick={() => onOpen(item.application)}>
                      {item.application.company} · {item.application.role}
                    </button>
                  </div>
                  <span className={`task-due ${daysUntil(item.date) < 0 ? 'overdue' : ''}`}>
                    {dueLabel(item.date)}
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="small-empty">
          <Check size={23} aria-hidden="true" />
          <p>Chưa có mục ưu tiên. Hãy đặt hạn cho một hồ sơ hoặc thêm việc cần làm.</p>
        </div>
      )}
      <div className="priority-actions">
        {limit < items.length && (
          <button className="button secondary wide" onClick={() => setLimit(limit + batch)}>
            Hiện thêm mục ưu tiên
          </button>
        )}
        <button className="button secondary wide" onClick={onTasks}>
          Xem việc cần làm <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
