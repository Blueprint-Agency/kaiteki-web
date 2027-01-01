/**
 * The one results-imagery disclaimer (ADR-0001 §2). Deliberately not exported:
 * the string exists in exactly one place so it cannot be edited away on a
 * single page. validate-concerns.mts Q-18 fails if a concern declares
 * `results` and no concern renderer renders this.
 */
const RESULTS_DISCLAIMER = {
  en: "Photographs of Kaiteki patients, published with consent. Individual results vary and are not guaranteed. These images are not a promise of outcome. A doctor will assess whether any treatment is suitable for you.",
  zh: "照片来自 Kaiteki 患者，经本人同意发布。效果因人而异，不作保证。这些图片并非对效果的承诺。医生会评估任何疗程是否适合你。",
  ms: "Gambar pesakit Kaiteki, disiarkan dengan kebenaran. Hasil berbeza bagi setiap individu dan tidak dijamin. Gambar ini bukan janji hasil. Doktor akan menilai sama ada sesuatu rawatan sesuai untuk anda.",
} as const;

/** Rendered with every results gallery. Each locale's wording lives here too,
 *  so the one-place rule holds across languages. */
export function ResultsDisclaimer({ locale = "en" }: { locale?: keyof typeof RESULTS_DISCLAIMER }) {
  return (
    <p className="text-sm leading-relaxed text-ink-500">{RESULTS_DISCLAIMER[locale]}</p>
  );
}

const STANDING_DISCLAIMER = {
  en: "This page is general information about aesthetic treatments and is not medical advice. Treatments carry risks that are explained during consultation, and individual results vary. A doctor will assess whether a treatment is suitable for you before it is carried out.",
  zh: "本页内容为医美疗程的一般资讯，并非医疗建议。疗程有一定风险，会在咨询时说明，效果因人而异。进行任何疗程之前，医生会先评估它是否适合你。",
  ms: "Halaman ini ialah maklumat umum tentang rawatan estetik dan bukan nasihat perubatan. Rawatan mempunyai risiko yang akan diterangkan semasa konsultasi, dan hasil berbeza bagi setiap individu. Doktor akan menilai sama ada sesuatu rawatan sesuai untuk anda sebelum ia dijalankan.",
} as const;

/** For a page that informs about a prescription medicine (Post.hideBooking):
 *  the standing text would call the medicine an aesthetic treatment we carry out. */
const MEDICINE_DISCLAIMER = {
  en: "This page is general information, which includes a prescription medicine, and is not medical advice. Speak to the doctor who treats you, or a pharmacist.",
  zh: "本页内容为一般资讯，其中涉及处方药，并非医疗建议。请咨询为你治疗的医生或药剂师。",
  ms: "Halaman ini ialah maklumat umum, termasuk tentang ubat preskripsi, dan bukan nasihat perubatan. Sila berbincang dengan doktor yang merawat anda atau ahli farmasi.",
} as const;

/** Standing medical disclaimer on every YMYL page (docs/05 §4.2). */
export function Disclaimer({
  locale = "en",
  medicine = false,
}: {
  locale?: keyof typeof STANDING_DISCLAIMER;
  medicine?: boolean;
}) {
  return (
    <p className="border-t border-hairline pt-5 text-sm leading-relaxed text-ink-500">
      {(medicine ? MEDICINE_DISCLAIMER : STANDING_DISCLAIMER)[locale]}
    </p>
  );
}
