import "./CourseDetails.css";
import { STATUS_STYLES } from "../../../constants/constants";
import type { Course, Status } from "../../../types/types";
import { StatusDot } from "../../status-dot/StatusDot";

type Props = {
    course: Course | null;
    catalog: Map<string, { name?: string }>;
    status: Status;
    missing: string[]; // prerequisites not yet completed
    statusOf: (id: string) => Status;
    unlocks: Course[]; // courses that list this one as a prerequisite
    onToggleDone: (id: string) => void;
    onClearProgress: () => void;
};

/** Side panel describing the selected course. */
export function CourseDetails({ course, catalog, status, missing, statusOf, unlocks, onToggleDone, onClearProgress }: Props) {
    if (!course) {
        return (
            <aside className="pv-side" aria-live="polite">
                <p className="pv-side-empty">Select a course on the map to see its prerequisites</p>
            </aside>
        );
    }

    const style = STATUS_STYLES[status];

    return (
        <aside className="pv-side" aria-live="polite">
            <h3>{course.name ?? course.id}</h3>
            {course.description && <p>{course.description}</p>}
            {course.difficulty !== undefined && <p className="mono-meta pv-meta">{course.category} · Difficulty {course.difficulty}/5</p>}
            {Boolean(course.recommended?.length) && <p><strong>Recommended, not required:</strong> {course.recommended!.map((id) => catalog.get(id)?.name ?? id).join(', ')}</p>}

            <p className="pv-status" style={{ color: style.text }}>
                <StatusDot status={status} />
                {style.label}
            </p>

            {missing.length > 0 ? (
                <div>
                    <p>
                        {missing.length} course{missing.length > 1 ? "s" : ""} to finish first:
                    </p>
                    <ul>
                        {missing.map((id) => (
                            <li key={id}>
                                <StatusDot status={statusOf(id)} />
                                {catalog.get(id)?.name ?? id}
                            </li>
                        ))}
                    </ul>
                </div>
            ) : (
                <p>Nothing left to take before this one</p>
            )}

            {unlocks.length > 0 && (
                <p>
                    <strong>Opens up:</strong> {unlocks.map((u) => u.name ?? u.id).join(", ")}
                </p>
            )}

            <div className="pv-side-actions">
                <button className="pv-btn" onClick={() => onToggleDone(course.id)}>
                    {status === "done" ? "Mark as not completed" : "Mark as completed"}
                </button>
                <button className="pv-btn alt" onClick={onClearProgress}>
                    Clear all progress
                </button>
            </div>
        </aside>
    );
}