import { clsx, type ClassValue } from "clsx";

const conflictGroups = [
  /^text-(\w+)/,
  /^bg-(\w+)/,
  /^p-\d+/,
  /^px-\d+/,
  /^py-\d+/,
  /^pt-\d+/,
  /^pr-\d+/,
  /^pb-\d+/,
  /^pl-\d+/,
  /^m-\d+/,
  /^mx-\d+/,
  /^my-\d+/,
  /^mt-\d+/,
  /^mr-\d+/,
  /^mb-\d+/,
  /^ml-\d+/,
  /^rounded(-\w+)?/,
  /^border-\d+$/,
  /^border-(\w+)-\d+$/,
  /^border-(solid|dashed|dotted|double|none)$/,
];

const removeConflicts = (classes: string[]) => {
  const finalClasses: string[] = [];
  const seen = new Map<string, string>();

  for (const cls of classes) {
    let matched = false;

    for (const regex of conflictGroups) {
      const match = cls.match(regex);
      if (match) {
        seen.set(regex.source, cls);
        matched = true;
        break;
      }
    }

    if (!matched) finalClasses.push(cls);
  }

  for (const val of seen.values()) {
    finalClasses.push(val);
  }

  return finalClasses;
};

export const twClsx = (...inputs: ClassValue[]) => {
  const flat = clsx(inputs).split(/\s+/);
  return removeConflicts(flat).join(" ");
};
