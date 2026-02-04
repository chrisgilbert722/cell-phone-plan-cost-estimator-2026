export interface CellPhonePlanInput {
    lines: '1' | '2' | '3' | '4+';
    dataTier: 'basic' | 'standard' | 'unlimited' | 'premium';
    carrierTier: 'budget' | 'mid' | 'premium';
    devicePayment: 'no' | 'yes';
    insurance: 'no' | 'yes';
}

export interface CellPhonePlanResult {
    monthlyBillLow: number;
    monthlyBillHigh: number;
    baseCostPerLine: number;
    totalLines: number;
    devicePaymentCost: number;
    insuranceCost: number;
    dataAllowance: string;
    nationalAverage: number;
}

export const defaultValues: CellPhonePlanInput = {
    lines: '2',
    dataTier: 'unlimited',
    carrierTier: 'mid',
    devicePayment: 'yes',
    insurance: 'no'
};

export function calculateCellPhonePlan(input: CellPhonePlanInput): CellPhonePlanResult {
    const lineCount: Record<string, number> = { '1': 1, '2': 2, '3': 3, '4+': 4 };
    const dataCosts: Record<string, Record<string, number>> = {
        budget: { basic: 25, standard: 35, unlimited: 45, premium: 55 },
        mid: { basic: 40, standard: 55, unlimited: 75, premium: 90 },
        premium: { basic: 50, standard: 70, unlimited: 90, premium: 110 }
    };
    const dataLabels: Record<string, string> = { basic: '2-5 GB', standard: '10-15 GB', unlimited: 'Unlimited', premium: 'Unlimited+' };
    const multiLineDiscount: Record<string, number> = { '1': 1.0, '2': 0.85, '3': 0.75, '4+': 0.65 };

    const baseCostPerLine = dataCosts[input.carrierTier][input.dataTier];
    const totalLines = lineCount[input.lines];
    const discountedPerLine = baseCostPerLine * multiLineDiscount[input.lines];
    const basePlanCost = discountedPerLine * totalLines;

    const devicePaymentCost = input.devicePayment === 'yes' ? 35 * totalLines : 0;
    const insuranceCost = input.insurance === 'yes' ? 15 * totalLines : 0;

    const totalBase = basePlanCost + devicePaymentCost + insuranceCost;
    const monthlyBillLow = Math.round(totalBase * 0.95);
    const monthlyBillHigh = Math.round(totalBase * 1.05);
    const nationalAverage = 144;

    return {
        monthlyBillLow,
        monthlyBillHigh,
        baseCostPerLine: Math.round(discountedPerLine),
        totalLines,
        devicePaymentCost,
        insuranceCost,
        dataAllowance: dataLabels[input.dataTier],
        nationalAverage
    };
}
