/** Replaces `{key}` tokens in content strings, e.g. "Subscribed {date}". */
export const fillTemplate = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (token, key: string) =>
    key in values ? String(values[key]) : token,
  )
