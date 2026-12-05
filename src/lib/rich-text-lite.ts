// Tampilan ramah untuk teks yang mengandung HTML sederhana di panel editor.
//   <br>                          <->  baris baru (Enter)
//   <span class="accent">x</span> <->  {{x}}
//   <b>x</b> / <strong>x</strong> <->  **x**
//   <i>x</i> / <em>x</em>         <->  __x__
// Tag lain dibiarkan apa adanya.

export function htmlToPlain(html: string): string {
  return html
    .replace(/\s*\r?\n\s*/g, " ") // baris baru di sumber HTML = spasi saat ditampilkan
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<span class="accent">([\s\S]+?)<\/span>/gi, (_m, inner: string) => `{{${inner}}}`)
    .replace(/<(b|strong)>([\s\S]+?)<\/\1>/gi, (_m, _t: string, inner: string) => `**${inner}**`)
    .replace(/<(i|em)>([\s\S]+?)<\/\1>/gi, (_m, _t: string, inner: string) => `__${inner}__`);
}

export function plainToHtml(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\{\{([\s\S]+?)\}\}/g, (_m, inner: string) => `<span class="accent">${inner}</span>`)
    .replace(/\*\*([\s\S]+?)\*\*/g, (_m, inner: string) => `<b>${inner}</b>`)
    .replace(/__([\s\S]+?)__/g, (_m, inner: string) => `<em>${inner}</em>`)
    .replace(/\n/g, "<br>");
}
