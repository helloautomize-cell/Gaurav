import { getSeoPage } from "./seo/pages";

/** First matching rule wins, so a new guide gets its treatment link from its slug. */
const RULES: [RegExp, string, string][] = [
  [/brachytherapy/, "/brachytherapy/", "HDR brachytherapy in Pune with Dr Gaurav Jaswal"],
  [/srs|sbrt|stereotactic/, "/srs-sbrt/", "SRS and SBRT treatment in Pune with Dr Gaurav Jaswal"],
  [/igrt-radiation/, "/igrt/", "Image-guided radiotherapy (IGRT) in Pune with Dr Gaurav Jaswal"],
  [/imrt|vmat|tomotherapy/, "/imrt-vmat/", "IMRT and VMAT radiotherapy in Pune with Dr Gaurav Jaswal"],
  [/second-opinion|plan-review/, "/second-opinion/", "Cancer second opinion with Dr Gaurav Jaswal"],
  [/side-effects|painful/, "/your-treatment/", "What to expect at each step of radiation treatment"],
  [/./, "/treatments/", "Radiation therapy treatments in Pune with Dr Gaurav Jaswal"],
];

export function relatedTreatment(slug: string): { path: string; label: string } | null {
  const rule = RULES.find(([pattern]) => pattern.test(slug));
  return rule ? { path: getSeoPage(rule[1]).path, label: rule[2] } : null;
}
