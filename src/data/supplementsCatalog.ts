import { SUPPLEMENT_CATEGORY_META, type SupplementEntry } from '../types/supplement';
import { FOOD_HERBAL_SUPPLEMENTS } from './supplementsFoodHerbal';
import { FRUIT_VINEGAR_SUPPLEMENTS } from './supplementsFruitVinegars';
import { FOOD_EXTRA_SUPPLEMENTS } from './supplementsFoodExtra';
import { SUPPLEMENTS_CATALOG_A } from './supplementsCatalogA';
import { SUPPLEMENTS_CATALOG_B } from './supplementsCatalogB';
import { SUPPLEMENTS_CATALOG_FORMULAS } from './supplementsCatalogFormulas';

export { FOOD_HERBAL_SUPPLEMENTS, FRUIT_VINEGAR_SUPPLEMENTS, FOOD_EXTRA_SUPPLEMENTS };

/**
 * Khazain al-Mukammilat — Volume III of Khazain al-Mufradat
 * Compiled by Hakeem Aamir Hussain Abbasi.
 *
 * Opens by default on whole-food and herbal supplements (with complete Urdu &
 * English prose and exact ingredient quantities for blends), while preserving
 * the evidence-based vitamin, mineral, and clinical nutrient reference set.
 */
export const SUPPLEMENTS_CATALOG: SupplementEntry[] = [
  ...FOOD_HERBAL_SUPPLEMENTS,
  ...FRUIT_VINEGAR_SUPPLEMENTS,
  ...FOOD_EXTRA_SUPPLEMENTS,
  ...SUPPLEMENTS_CATALOG_FORMULAS,
  ...SUPPLEMENTS_CATALOG_A,
  ...SUPPLEMENTS_CATALOG_B,
].map((entry) => ({
  ...entry,
  sourceType: entry.sourceType ?? SUPPLEMENT_CATEGORY_META[entry.category].sourceType,
}));
