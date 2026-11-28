import type { Status } from '../../types/types';
import './StatusDot.css';

/** Station marker for a course: filled when done, amber ring when ready, grey ring when locked. */
export function StatusDot({ status }: { status: Status }) {
    return <span className={`status-dot ${status}`} aria-hidden="true" />;
}
