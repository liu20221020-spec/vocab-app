export async function translate(text: string): Promise<string> {
  const res = await fetch(
    `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|zh`
  );
  const data = await res.json();
  return data.responseData?.translatedText || "";
}
