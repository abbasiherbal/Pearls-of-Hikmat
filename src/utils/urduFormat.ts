/**
 * Pure Urdu display formatters so Urdu mode renders clean Urdu measurements,
 * temperament degrees, and classical references without stray English words.
 */

const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toUrduDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => URDU_DIGITS[Number(d)] ?? d);
}

export function localizeTeaAmountUr(amount: string): string {
  if (!amount) return '';
  let out = amount
    .replace(/½/g, 'آدھا')
    .replace(/¼/g, 'چوتھائی')
    .replace(/¾/g, 'تین چوتھائی')
    .replace(/–|-/g, ' تا ')
    .replace(/\b(\d+(?:\.\d+)?)\s*tbsp\b/gi, '$1 کھانے کا چمچ')
    .replace(/\b(\d+(?:\.\d+)?)\s*tsp\b/gi, '$1 چائے کا چمچ')
    .replace(/\btbsp\b/gi, 'کھانے کا چمچ')
    .replace(/\btsp\b/gi, 'چائے کا چمچ')
    .replace(/\bcups?\b/gi, 'کپ')
    .replace(/\bpods?\b/gi, 'عدد')
    .replace(/\bstrands?\b/gi, 'ریشے')
    .replace(/\binch\s+stick\b/gi, 'انچ کا ٹکڑا')
    .replace(/\binch\s+piece\b/gi, 'انچ کا ٹکڑا')
    .replace(/\binch\b/gi, 'انچ')
    .replace(/\bstick\b/gi, 'ٹکڑا')
    .replace(/\bslices?\b/gi, 'قاشیں')
    .replace(/\bcloves?\b/gi, 'عدد لونگ')
    .replace(/\balmonds?\b/gi, 'بادام')
    .replace(/\bleaves\b/gi, 'پتے')
    .replace(/\bleaf\b/gi, 'پتہ')
    .replace(/\bberries\b/gi, 'دانے')
    .replace(/\bseeds?\b/gi, 'بیج')
    .replace(/\bflowers?\b/gi, 'پھول')
    .replace(/\bpinch\b/gi, 'چٹکی')
    .replace(/\bgram(s)?\b/gi, 'گرام')
    .replace(/\b(\d+)\s*g\b/gi, '$1 گرام')
    .replace(/\b(\d+)\s*ml\b/gi, '$1 ملی لیٹر')
    .replace(/\boptional\b/gi, 'اختیاری')
    .replace(/\bfresh\b/gi, 'تازہ')
    .replace(/\bdried\b/gi, 'خشک')
    .replace(/\bcrushed\b/gi, 'کٹا ہوا')
    .replace(/\bgrated\b/gi, 'کدوکش')
    .replace(/\bjuice\b/gi, 'رس')
    .replace(/\bto taste\b/gi, 'حسبِ ذائقہ')
    .replace(/\bsprig\b/gi, 'ٹہنی')
    .replace(/\bbag\b/gi, 'تھیلی')
    .replace(/\bpetals?\b/gi, 'پتیاں')
    .replace(/\bpieces?\b/gi, 'ٹکڑے')
    .replace(/\bdrops?\b/gi, 'قطرے')
    .replace(/\bfew\b/gi, 'چند')
    .replace(/\bsmall\b/gi, 'چھوٹا')
    .replace(/\bmedium\b/gi, 'درمیانہ')
    .replace(/\braw honey\b/gi, 'خالص شہد')
    .replace(/\bsqueeze\b/gi, 'چند قطرے')
    .replace(/\s+/g, ' ')
    .trim();

  return toUrduDigits(out);
}

export function localizeMizajDegreeUr(deg: string): string {
  if (!deg) return '';
  let out = deg
    .replace(/Hot\s*1°/gi, 'گرم درجہ اول')
    .replace(/Hot\s*2°/gi, 'گرم درجہ دوم')
    .replace(/Hot\s*3°/gi, 'گرم درجہ سوم')
    .replace(/Warm\s*1°/gi, 'گرم درجہ اول')
    .replace(/Warm\s*2°/gi, 'گرم درجہ دوم')
    .replace(/Warm\s*3°/gi, 'گرم درجہ سوم')
    .replace(/Warm\s*1–2°/gi, 'گرم درجہ اول تا دوم')
    .replace(/Hot\s*1–2°/gi, 'گرم درجہ اول تا دوم')
    .replace(/Hot\s*2–3°/gi, 'گرم درجہ دوم تا سوم')
    .replace(/Cold\s*1°/gi, 'سرد درجہ اول')
    .replace(/Cold\s*2°/gi, 'سرد درجہ دوم')
    .replace(/Cold\s*3°/gi, 'سرد درجہ سوم')
    .replace(/Cool\s*1°/gi, 'سرد درجہ اول')
    .replace(/Cool\s*2°/gi, 'سرد درجہ دوم')
    .replace(/Dry\s*1°/gi, 'خشک درجہ اول')
    .replace(/Dry\s*2°/gi, 'خشک درجہ دوم')
    .replace(/Dry\s*3°/gi, 'خشک درجہ سوم')
    .replace(/Moist\s*1°/gi, 'تر درجہ اول')
    .replace(/Moist\s*2°/gi, 'تر درجہ دوم')
    .replace(/Moist\s*3°/gi, 'تر درجہ سوم')
    .replace(/Mildly Cooling/gi, 'ہلکا سرد')
    .replace(/Mildly Warming/gi, 'ہلکا گرم')
    .replace(/Slightly Warming/gi, 'ہلکا گرم')
    .replace(/Slightly Cooling/gi, 'ہلکا سرد')
    .replace(/Cooling/gi, 'سرد')
    .replace(/Warming/gi, 'گرم')
    .replace(/Balanced/gi, 'معتدل')
    .replace(/Moistening/gi, 'تر')
    .replace(/Drying/gi, 'خشک')
    .replace(/External\s*use\s*only/gi, 'صرف بیرونی استعمال')
    .replace(/External/gi, 'بیرونی استعمال')
    .replace(/Toxic\s*reference/gi, 'زہریلا حوالہ')
    .replace(/Safety\s*Ref/gi, 'حفاظتی حوالہ')
    .replace(/Caution/gi, 'احتیاط')
    .replace(/1st\s*degree/gi, 'درجہ اول')
    .replace(/2nd\s*degree/gi, 'درجہ دوم')
    .replace(/3rd\s*degree/gi, 'درجہ سوم')
    .replace(/4th\s*degree/gi, 'درجہ چہارم')
    .replace(/\s*\(\s*[^)]*Latin[^)]*\)/gi, '')
    .trim();

  return toUrduDigits(out);
}

export function localizeSteepTimeUr(str: string): string {
  if (!str) return '';
  const out = str
    .replace(/–|-/g, ' تا ')
    .replace(/minutes?/gi, 'منٹ')
    .replace(/\bmin\b/gi, 'منٹ')
    .replace(/\bhrs?\b/gi, 'گھنٹہ')
    .replace(/\bhours?\b/gi, 'گھنٹے')
    .replace(/\bcovered\b/gi, 'ڈھک کر')
    .replace(/\bsimmer\b/gi, 'ہلکی آنچ پر ابال')
    .replace(/\btraditional decoction\b/gi, 'روایتی جوشاندہ')
    .replace(/\bafter\b/gi, 'بعد از')
    .replace(/\bspice\b/gi, 'مصالحہ')
    .replace(/\bsteep\b/gi, 'دم دیں')
    .replace(/\bboil\b/gi, 'ابالیں')
    .replace(/\bovernight\b/gi, 'رات بھر')
    .replace(/\s+/g, ' ')
    .trim();
  return toUrduDigits(out);
}

export function localizeRefUr(ref: string): string {
  return ref
    .replace(/Qarabadeen-e-Najmul Ghani\s*—\s*page pending verification/gi, 'قرابادینِ نجم الغنی (صفحہ نمبر کی تصدیق زیرِ تکمیل)')
    .replace(/Qarabadeen-e-Najmul Ghani/gi, 'قرابادینِ نجم الغنی')
    .replace(/National Formulary of Unani Medicine\s*\(NFUM\)\s*—\s*page pending verification/gi, 'قومی قرابادینِ طبِ یونانی (صفحہ نمبر کی تصدیق زیرِ تکمیل)')
    .replace(/National Formulary of Unani Medicine\s*\(NFUM\)\s*—\s*Vol\.\s*I\s*reference pending/gi, 'قومی قرابادینِ طبِ یونانی، جلد اول (حوالہ زیرِ تصدیق)')
    .replace(/NFUM\s*—\s*entry pending page verification/gi, 'قومی قرابادینِ طبِ یونانی (صفحہ نمبر زیرِ تصدیق)')
    .replace(/NFUM/gi, 'قومی قرابادینِ طبِ یونانی')
    .replace(/Ayurvedic Formulary of India\s*\(AFI\)\s*—\s*page pending verification/gi, 'آیورویدک قرابادینِ ہند (صفحہ نمبر زیرِ تصدیق)')
    .replace(/Ayurvedic Formulary of India\s*\(AFI\)/gi, 'آیورویدک قرابادینِ ہند')
    .replace(/Khazain al-Murakkabat\s*\(Hakeem Aamir Hussain Abbasi\)/gi, 'خزائن المركبات (حکیم عامر حسین عباسی)')
    .replace(/page pending verification/gi, 'صفحہ نمبر زیرِ تصدیق')
    .replace(/entry pending verification/gi, 'اندراج زیرِ تصدیق')
    .replace(/WHO\s*/gi, 'عالمی ادارۂ صحت ')
    .replace(/NIH Office of Dietary Supplements/gi, 'امریکی قومی ادارۂ غذائی سپلیمنٹس');
}
