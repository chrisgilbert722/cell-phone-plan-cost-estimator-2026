import { CellPhonePlanResult } from '../logic/cellPhonePlanCalculations';
interface ResultsPanelProps { result: CellPhonePlanResult; }
export default function ResultsPanel({ result }: ResultsPanelProps) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const bg = result.monthlyBillHigh <= 150 ? 'var(--color-positive)' : 'var(--color-negative)';
    return (
        <div className="results-panel" style={{ background: bg }}>
            <h2>Estimated Monthly Cell Phone Bill</h2>
            <div className="hero-number">{fmt(result.monthlyBillLow)} – {fmt(result.monthlyBillHigh)}</div>
            <div className="hero-label">your estimated monthly cost for {result.totalLines} {result.totalLines === 1 ? 'line' : 'lines'}</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.baseCostPerLine)}</div><div className="stat-label">Per Line</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.monthlyBillLow * 12)} – {fmt(result.monthlyBillHigh * 12)}</div><div className="stat-label">Yearly Cost</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.nationalAverage)}</div><div className="stat-label">National Avg (2 lines)</div></div>
            </div>
        </div>
    );
}
