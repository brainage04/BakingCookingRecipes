import type { OptionState, OptionValue, RecipeOption } from '../data/types';
import { normalizeBatchInput, optionDefaults } from '../lib/calculations';

function readValue(input: HTMLInputElement | HTMLSelectElement): OptionValue | undefined {
  const kind = input.dataset.optionKind;
  if (kind === 'toggle' && input instanceof HTMLInputElement) return input.checked;
  if (kind === 'choice') {
    if (input instanceof HTMLInputElement && input.type === 'radio' && !input.checked) return undefined;
    return input.value;
  }
  if (kind === 'amount' && input instanceof HTMLInputElement) {
    if (input.validity.rangeOverflow) return Number(input.max);
    if (input.validity.rangeUnderflow) return Number(input.min);
    return normalizeBatchInput(input.value);
  }
  return undefined;
}

/**
 * Starts from each option's default, then keeps the state in step with the controls inside `root`.
 * Returns the live state object; `onChange` runs after every change.
 */
export function bindOptionControls(
  root: ParentNode,
  options: readonly RecipeOption[],
  onChange: () => void,
): Record<string, OptionValue> {
  const state: Record<string, OptionValue> = { ...optionDefaults(options) } as Record<string, OptionValue>;
  const controls = root.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-option-key]');
  for (const control of controls) {
    // A browser may restore form values on reload or Back, so the controls are the source of truth.
    const restored = readValue(control);
    if (control.dataset.optionKey && restored !== undefined) state[control.dataset.optionKey] = restored;
    const handler = () => {
      const key = control.dataset.optionKey;
      const value = readValue(control);
      if (key && value !== undefined) state[key] = value;
      onChange();
    };
    if (control.dataset.optionKind === 'amount') {
      control.addEventListener('change', () => {
        const amount = readValue(control);
        if (typeof amount === 'number' && amount !== Number(control.value)) control.value = String(amount);
      });
    }
    control.addEventListener(control.dataset.optionKind === 'amount' ? 'input' : 'change', handler);
  }
  return state;
}

export type { OptionState };
