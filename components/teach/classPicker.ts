import { catalogName, catalogOrg, catalogShortName } from "@/components/home/catalogLabels";
import type { Language } from "@/i18n";
import { classExamGroups } from "@/lib/classes";
import { TEST_CATALOG } from "@/lib/testCatalog";

const catalog = new Map(TEST_CATALOG.map((t) => [t.id, t]));
const groups = classExamGroups();

// Keep draft validation independent of the language. A locale change must
// never restore an older draft over the class names the teacher just typed.
export const pickerExamIds = new Set(groups.flatMap((g) => g.exams.map((e) => e.id)));

export function classPickerGroups(language: Language) {
  return groups.map(({ title, exams }) => ({
    title,
    exams: exams.map((exam) => {
      const test = catalog.get(exam.id);
      const name = test ? catalogName(test, language) : exam.name;
      const shortName = test ? catalogShortName(test, language) : exam.shortName;
      const org = test ? catalogOrg(test, language) : exam.org;
      const search = [name, shortName, org, exam.name, exam.shortName, exam.org].join(" ").toLowerCase();
      return { ...exam, name, shortName, org, search };
    }),
  }));
}
