const MARKUP = `<a referrerpolicy="origin" target="_blank" href="https://trustseal.enamad.ir/?id=8860636&Code=bu6mACV10wXJdIWOMFvoVuxcDWgNAo47"><img referrerpolicy="origin" src="https://trustseal.enamad.ir/logo.aspx?id=8860636&Code=bu6mACV10wXJdIWOMFvoVuxcDWgNAo47" alt="نماد اعتماد الکترونیکی" style="cursor:pointer" code="bu6mACV10wXJdIWOMFvoVuxcDWgNAo47"></a>`;

export function EnamadSeal() {
  return <span className="inline-flex" dangerouslySetInnerHTML={{ __html: MARKUP }} />;
}
