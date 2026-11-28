// حوارات بديلة عن confirm/prompt الأصلية للمتصفح (بنفس شكل حوارات صفحة الطوارئ em)
export const dlg = $state({ open: false, title: '', message: '', input: null, value: '', danger: false });
let resolver = null;

function show(o) {
  return new Promise((resolve) => {
    if (resolver) resolver(dlg.input !== null ? null : false);   // حوار سابق معلّق: ألغِه
    resolver = resolve;
    Object.assign(dlg, { open: true, title: o.title || '', message: o.message || '', input: o.input ?? null, value: o.input ?? '', danger: !!o.danger });
  });
}
export const askConfirm = (message, o = {}) => show({ ...o, message });
export const askPrompt = (message, value = '', o = {}) => show({ ...o, message, input: value });

export function finish(ok) {
  const r = resolver; resolver = null; dlg.open = false;
  if (r) r(dlg.input !== null ? (ok ? dlg.value.trim() : null) : !!ok);
}
