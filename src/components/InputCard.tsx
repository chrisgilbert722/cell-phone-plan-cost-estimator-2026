import { CellPhonePlanInput } from '../logic/cellPhonePlanCalculations';
interface Props { inputs: CellPhonePlanInput; onInputChange: (inputs: Partial<CellPhonePlanInput>) => void; }
export default function InputCard({ inputs, onInputChange }: Props) {
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Your Information</h2>
            <div className="input-grid">
                <div className="input-group">
                    <label htmlFor="lines">Number of Lines</label>
                    <select id="lines" value={inputs.lines} onChange={e => onInputChange({ lines: e.target.value as CellPhonePlanInput['lines'] })}>
                        <option value="1">1 line</option><option value="2">2 lines</option><option value="3">3 lines</option><option value="4+">4+ lines</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="dataTier">Data Plan</label>
                    <select id="dataTier" value={inputs.dataTier} onChange={e => onInputChange({ dataTier: e.target.value as CellPhonePlanInput['dataTier'] })}>
                        <option value="basic">Basic (2-5 GB)</option><option value="standard">Standard (10-15 GB)</option><option value="unlimited">Unlimited</option><option value="premium">Premium Unlimited</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="carrierTier">Carrier Type</label>
                    <select id="carrierTier" value={inputs.carrierTier} onChange={e => onInputChange({ carrierTier: e.target.value as CellPhonePlanInput['carrierTier'] })}>
                        <option value="budget">Budget (Mint, Visible, etc.)</option><option value="mid">Mid-tier (Cricket, Metro, etc.)</option><option value="premium">Premium (Verizon, AT&T, T-Mobile)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="devicePayment">Device Payments</label>
                    <select id="devicePayment" value={inputs.devicePayment} onChange={e => onInputChange({ devicePayment: e.target.value as CellPhonePlanInput['devicePayment'] })}>
                        <option value="no">No (own device)</option><option value="yes">Yes (financing phone)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="insurance">Phone Insurance</label>
                    <select id="insurance" value={inputs.insurance} onChange={e => onInputChange({ insurance: e.target.value as CellPhonePlanInput['insurance'] })}>
                        <option value="no">No</option><option value="yes">Yes</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
