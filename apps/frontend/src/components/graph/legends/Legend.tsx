import "./Legend.css";
import { STATUS_STYLES } from "../../../constants/constants";
import type { Status } from "../../../types/types";
import { StatusDot } from "../../status-dot/StatusDot";

export function Legend() {
    return (
        <div className="pv-legend ui">
            {(Object.keys(STATUS_STYLES) as Status[]).map((status) => (
                <span key={status}>
                    <StatusDot status={status} />
                    {STATUS_STYLES[status].label}
                </span>
            ))}
            <span>
                <i className="pv-legend-selected" />
                Selected course
            </span>
        </div>
    );
}