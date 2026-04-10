import { Link, useNavigate } from "react-router-dom";
import {
  getClassSubjectAverages,
  getClassSummary,
  getStudentSummary,
} from "../analytics";
import { students } from "../data";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function TeacherDashboard() {
  const navigate = useNavigate();
  const classSummary = getClassSummary();
  const subjectAverages = getClassSubjectAverages();

  const handleOpenStudent = (studentId) => {
    navigate(`/student/${studentId}`);
  };

  return (
    <div className="app-shell">
      <aside className="app-shell__sidebar">
        <div className="brand">
          <div className="brand__logo">
            <div className="brand__logo-dot" />
          </div>
          <div className="brand__text">
            <div className="brand__title">PulseBoard</div>
            <div className="brand__subtitle">
              Student performance studio
            </div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section__label">Workspace</div>
          <ul className="nav-list">
            <li className="nav-item">
              <button
                type="button"
                className="nav-link nav-link--active"
              >
                <span className="nav-link__dot" />
                Teacher dashboard
              </button>
            </li>
            <li className="nav-item">
              <Link to="/" className="nav-link">
                <span className="nav-link__dot" />
                Switch role
              </Link>
            </li>
          </ul>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section__label">
            Students (demo)
          </div>
          <ul className="nav-list">
            {students.map((s) => (
              <li key={s.id} className="nav-item">
                <button
                  type="button"
                  className="nav-link"
                  onClick={() => handleOpenStudent(s.id)}
                >
                  <span className="nav-link__dot" />
                  {s.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="sidebar-footer">
          <span>Demo dataset</span>
          <span className="tag">Front-end only</span>
        </div>
      </aside>

      <main className="app-shell__main">
        <header className="topbar">
          <div className="topbar__title-group">
            <div className="topbar__title">
              Teacher view · Class overview
            </div>
            <div className="topbar__subtitle">
              Monitor cohort health, then jump into individual
              student reports.
            </div>
          </div>
        </header>

        <div className="app-shell__scroll">
          <section className="page">
            <div className="page__grid page__grid--full">
              <div className="card">
                <div className="card__header">
                  <div>
                    <div className="card__title">
                      Cohort health
                    </div>
                    <div className="card__subtitle">
                      Summary across all demo students.
                    </div>
                  </div>
                </div>

                <div className="kpi-grid">
                  <div className="kpi">
                    <div className="kpi__label">
                      Average across all subjects
                    </div>
                    <div className="kpi__value">
                      {classSummary.overallAverage.toFixed(1)}%
                    </div>
                    <div className="kpi__trend text-soft">
                      {classSummary.totalStudents} students
                      in this demo cohort
                    </div>
                  </div>

                  <div className="kpi">
                    <div className="kpi__label">
                      At-risk learners
                    </div>
                    <div className="kpi__value">
                      {classSummary.atRiskCount}/
                      {classSummary.totalStudents}
                    </div>
                  </div>

                  <div className="kpi">
                    <div className="kpi__label">
                      Improving trend
                    </div>
                    <div className="kpi__value">
                      {classSummary.improvingCount}
                    </div>
                  </div>
                </div>
              </div>

              <div className="card card--subtle">
                <div className="card__header">
                  <div>
                    <div className="card__title">
                      Subject performance
                    </div>
                  </div>
                </div>

                <div className="chart-wrapper chart-wrapper--compact">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={subjectAverages}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="subject" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Bar
                        dataKey="average"
                        radius={[8, 8, 2, 2]}
                        fill="#0ea5e9"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <section className="card card--subtle">
              <div className="card__header">
                <div className="card__title">
                  Student detail
                </div>
              </div>

              <table className="table">
                <thead>
                  <tr>
                    <th align="left">Student</th>
                    <th align="left">Grade / Cohort</th>
                    <th align="center">Overall avg.</th>
                    <th align="center">Risk</th>
                    <th align="center">Trend</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => {
                    const summary = getStudentSummary(s.id);
                    if (!summary) return null;

                    const riskChipClass =
                      summary.riskLevel === "high"
                        ? "chip chip--risk"
                        : summary.riskLevel === "medium"
                        ? "chip chip--warn"
                        : "chip chip--ok";

                    const trendLabel =
                      summary.recentTrend === "up"
                        ? "Improving"
                        : summary.recentTrend === "down"
                        ? "Declining"
                        : "Stable";

                    return (
                      <tr
                        key={s.id}
                        onClick={() => handleOpenStudent(s.id)}
                        style={{ cursor: "pointer" }}
                      >
                        <td>{s.name}</td>
                        <td className="text-soft">
                          {s.gradeLevel} · {s.cohort}
                        </td>
                        <td align="center">
                          {summary.overallAverage.toFixed(1)}%
                        </td>
                        <td align="center">
                          <span className={riskChipClass}>
                            {summary.riskLevel.toUpperCase()}
                          </span>
                        </td>
                        <td align="center">
                          <span className="badge-inline text-xs">
                            {trendLabel}
                          </span>
                        </td>
                        <td align="right">
                          <button
                            type="button"
                            className="btn btn--ghost text-xs"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenStudent(s.id);
                            }}
                          >
                            Open report
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          </section>
        </div>
      </main>
    </div>
  );
}