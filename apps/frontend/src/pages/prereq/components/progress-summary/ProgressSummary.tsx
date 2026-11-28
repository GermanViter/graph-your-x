import './ProgressSummary.css';
import type { Planner } from '../../../../hooks/usePrereqPlanner.ts';
import { StatusDot } from '../../../../components/status-dot/StatusDot.tsx';

export function ProgressSummary({ planner }: { planner: Planner }) {
    const { doneCount, courses, readyCourses, select } = planner;
    const total = courses.length;
    const percent = total ? Math.round((doneCount / total) * 100) : 0;

    return (
        <div className="progress-summary">
            <div>
                <p className="progress-label progress-count ui">
                    <span>{doneCount} of {total} courses completed</span>
                    <span className="mono-meta">{percent}%</span>
                </p>
                <div
                    className="progress-bar"
                    role="progressbar"
                    aria-label="Courses completed"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percent}
                >
                    <span style={{ transform: `scaleX(${percent / 100})` }} />
                </div>
            </div>

            <div>
                <p className="progress-label ui">Ready to take now</p>
                {readyCourses.length > 0 ? (
                    <div className="progress-ready">
                        {readyCourses.map((c) => (
                            <button key={c.id} className="progress-chip" onClick={() => select(c.id)}>
                                <StatusDot status="ready" />
                                {c.name ?? c.id}
                            </button>
                        ))}
                    </div>
                ) : (
                    <p className="progress-none">
                        {total === 0 ? 'Add courses to see what you can take next' : 'Nothing is ready yet. Mark the courses you have finished.'}
                    </p>
                )}
            </div>
        </div>
    );
}
