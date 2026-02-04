import { CellPhonePlanResult, CellPhonePlanInput } from '../logic/cellPhonePlanCalculations';
interface Props { result: CellPhonePlanResult; inputs: CellPhonePlanInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const carrierLabels: Record<string, string> = { budget: 'Budget', mid: 'Mid-tier', premium: 'Premium' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead>
            <tbody>
                <tr><td>Number of Lines</td><td style={{ textAlign: 'right' }}>{result.totalLines}</td></tr>
                <tr><td>Data Plan</td><td style={{ textAlign: 'right' }}>{result.dataAllowance}</td></tr>
                <tr><td>Carrier Tier</td><td style={{ textAlign: 'right' }}>{carrierLabels[inputs.carrierTier]}</td></tr>
                <tr><td>Device Payments</td><td style={{ textAlign: 'right' }}>{inputs.devicePayment === 'yes' ? 'Yes' : 'No'}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Plan Cost ({result.totalLines} × {fmt(result.baseCostPerLine)})</td><td style={{ textAlign: 'right' }}>{fmt(result.baseCostPerLine * result.totalLines)}</td></tr>
                {result.devicePaymentCost > 0 && <tr><td>Device Payments</td><td style={{ textAlign: 'right' }}>{fmt(result.devicePaymentCost)}</td></tr>}
                {result.insuranceCost > 0 && <tr><td>Insurance</td><td style={{ textAlign: 'right' }}>{fmt(result.insuranceCost)}</td></tr>}
                <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.monthlyBillHigh <= 150 ? 'var(--color-positive)' : 'var(--color-negative)' }}><td>Monthly Bill</td><td style={{ textAlign: 'right' }}>{fmt(result.monthlyBillLow)} – {fmt(result.monthlyBillHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
