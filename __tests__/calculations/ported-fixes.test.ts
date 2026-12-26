/* Known-answer tests ported from the static CalcLabz debug build
   (calclabz PR #23, tests/formulas.test.js — 24 cases), adapted to the
   Next.js calculation functions. Values verified independently. */
import { describe, test, expect } from 'vitest';
import {
  calcEMI, calcSIP, calcGST, calcPreGST, calcCompoundInterest,
  calcSimpleInterest, calcIncomeTax, calcPPF, calcRD,
} from '@/lib/calculations/finance';
import { calcBMI, calcBMR, calcTDEE } from '@/lib/calculations/health';
import { calcPercentage } from '@/lib/calculations/math';

const sec = (r: ReturnType<typeof calcEMI>, label: string) =>
  r.secondary?.find((s) => s.label.includes(label))?.value ?? '';

describe('ported known-answer formulas', () => {
  test('EMI ₹10L / 8.5% / 60mo = ₹20,517', () => {
    expect(calcEMI({ principal: 1000000, rate: 8.5, tenure: 60 }).main.value).toBe('₹20,517');
  });
  test('EMI at 0% = principal / tenure', () => {
    expect(calcEMI({ principal: 120000, rate: 0, tenure: 12 }).main.value).toBe('₹10,000');
  });
  test('SIP ₹5,000 / 12% / 10y = ₹11,61,695 (en-IN grouping)', () => {
    expect(calcSIP({ monthly: 5000, return: 12, years: 10 }).main.value).toBe('₹11,61,695');
  });
  test('SIP at 0% = invested only, no NaN', () => {
    const r = calcSIP({ monthly: 5000, return: 0, years: 10 });
    expect(r.main.value).toBe('₹6,00,000');
    expect(JSON.stringify(r)).not.toContain('NaN');
  });
  test('GST intra-state: CGST+SGST, no IGST', () => {
    const r = calcGST({ net: 1000, rate: '18', supply: 'Intra-state (CGST + SGST)' });
    expect(r.main.value).toBe('₹1180.00');
    expect(sec(r, 'CGST')).toBe('₹90.00');
    expect(sec(r, 'SGST')).toBe('₹90.00');
    expect(r.secondary?.some((s) => s.label.startsWith('IGST'))).toBe(false);
  });
  test('GST inter-state: IGST only, no CGST/SGST', () => {
    const r = calcGST({ net: 1000, rate: '18', supply: 'Inter-state (IGST)' });
    expect(sec(r, 'IGST')).toBe('₹180.00');
    expect(r.secondary?.some((s) => s.label.startsWith('CGST'))).toBe(false);
  });
  test('Pre-GST ₹1,180 @18% intra = ₹1,000 net', () => {
    const r = calcPreGST({ gross: 1180, rate: '18', supply: 'Intra-state (CGST + SGST)' });
    expect(r.main.value).toBe('₹1000.00');
    expect(sec(r, 'CGST')).toBe('₹90.00');
  });
  test('Compound interest ₹1L / 8% / 5y annually', () => {
    const r = calcCompoundInterest({ principal: 100000, rate: 8, time: 5, compound: 'Annually' });
    expect(r.main.value).toBe('₹46932.81');
  });
  test('Compound interest at 0%: doubling = Never at 0%', () => {
    const r = calcCompoundInterest({ principal: 100000, rate: 0, time: 5 });
    expect(sec(r, 'Doubling')).toBe('Never at 0%');
    expect(r.main.value).toBe('₹0.00');
  });
  test('Simple interest ₹1L / 6% / 2y = ₹12,000', () => {
    expect(calcSimpleInterest({ principal: 100000, rate: 6, time: 2 }).main.value).toBe('₹12000.00');
  });
  test('Simple interest time=0: no NaN/Infinity', () => {
    const r = calcSimpleInterest({ principal: 100000, rate: 6, time: 0 });
    expect(JSON.stringify(r)).not.toMatch(/NaN|Infinity/);
  });
  test('Income tax new regime salary ₹12,75,000 = ₹0 (87A rebate)', () => {
    expect(calcIncomeTax({ income: 1275000, regime: 'New Regime' }).main.value).toBe('₹0');
  });
  test('Income tax new regime salary ₹12,85,000 = ₹10,400 (marginal relief)', () => {
    expect(calcIncomeTax({ income: 1285000, regime: 'New Regime' }).main.value).toBe('₹10,400');
  });
  test('Income tax new regime salary ₹20,00,000 = ₹1,92,400', () => {
    expect(calcIncomeTax({ income: 2000000, regime: 'New Regime' }).main.value).toBe('₹1,92,400');
  });
  test('Income tax old regime ₹10,00,000 below 60 = ₹1,06,600', () => {
    const r = calcIncomeTax({ income: 1000000, regime: 'Old Regime', age: 'Below 60' });
    expect(r.main.value).toBe('₹1,06,600');
    expect(sec(r, 'Taxable')).toBe('₹9,50,000');
  });
  test('Income tax old regime ₹10,00,000 above 80 = ₹93,600 (₹5L exemption)', () => {
    expect(calcIncomeTax({ income: 1000000, regime: 'Old Regime', age: 'Above 80 years' }).main.value).toBe('₹93,600');
  });
  test('PPF ₹5,000/mo / 7.1% / 15y = ₹16,27,284', () => {
    expect(calcPPF({ contribution: 5000, rate: 7.1, years: 15 }).main.value).toBe('₹16,27,284');
  });
  test('PPF at 0% = invested only (0% must not default to 7.1%)', () => {
    expect(calcPPF({ contribution: 5000, rate: 0, years: 15 }).main.value).toBe('₹9,00,000');
  });
  test('RD ₹5,000 / 6.5% / 12mo ≈ ₹62,143', () => {
    expect(calcRD({ monthly_rd: 5000, rate_rd: 6.5, tenure_rd: 12 }).main.value).toContain('62,143');
  });
  test('RD at 0% = deposits only, no NaN', () => {
    const r = calcRD({ monthly_rd: 5000, rate_rd: 0, tenure_rd: 12 });
    expect(JSON.stringify(r)).not.toMatch(/NaN|Infinity/);
    expect(r.main.value).toContain('60,000');
  });
  test('BMI 70kg/170cm = 24.2, Asian Overweight / WHO Normal', () => {
    const r = calcBMI({ weight: 70, height: 170 });
    expect(r.main.value).toBe('24.2');
    expect(sec(r, 'Asian')).toBe('Overweight');
    expect(sec(r, 'WHO')).toContain('Normal');
  });
  test('BMI Asian obese cutoff 27.5 (80kg/170cm = 27.7)', () => {
    const r = calcBMI({ weight: 80, height: 170 });
    expect(sec(r, 'Asian')).toBe('Obese');
    expect(sec(r, 'WHO')).toBe('Overweight');
  });
  test('BMR Mifflin-St Jeor male 70kg/170cm/30y = 1618 kcal; TDEE uses same base', () => {
    const bmr = calcBMR({ weight: 70, height: 170, age: 30, gender: 'Male' });
    expect(bmr.main.value).toBe('1618 kcal/day');
    const tdee = calcTDEE({ weight: 70, height: 170, age: 30, gender: 'Male', activity: 'Sedentary' });
    expect(sec(tdee, 'BMR')).toContain('1618');
    expect(tdee.main.value).toBe('1941 kcal/day'); // 1617.5 × 1.2
  });
  test('Percentage 25% of 200 = 50; zero value has no NaN', () => {
    expect(calcPercentage({ val: 200, pct: 25 }).main.value).toBe('50.00');
    expect(JSON.stringify(calcPercentage({ val: 0, pct: 25 }))).not.toMatch(/NaN|Infinity/);
  });
});
