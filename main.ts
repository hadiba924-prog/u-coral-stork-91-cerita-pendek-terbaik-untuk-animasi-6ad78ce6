// Entry for "Cerita Pendek Terbaik untuk Animasi AI"
// (make.fun bounty u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
//
// Writes one original short story in Bahasa Indonesia to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output), with no trailing
// newline. The story is 815 characters, inside the gate's 1-1000 range.
//
// The story: Nara, nine years old, lives on the 22nd floor and is not
// allowed downstairs alone. Every afternoon she lowers a red bucket on
// a clothesline rope to the bakso cart below, trading drawings for a
// bowl of meatball soup and a note. One rainy afternoon the cart is
// gone; she lowers the empty bucket anyway, and it comes back up heavy:
// a small yellow umbrella, and a wet note, "For the one upstairs, so
// you don't get rained on." The next morning she walks down herself
// for the first time.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY = `Nara, sembilan tahun, tinggal di lantai dua puluh dua dan tidak boleh turun sendiri. Setiap sore ia menurunkan ember merah dengan tali jemuran ke gerobak bakso Pakde Udin di bawah. Di dalam ember: gambar dan uang lima ribu. Yang naik kembali: semangkuk bakso dan secarik kertas. "Hari ini mendung," tulis Pakde Udin. "Besok cerah." Suatu sore hujan deras dan gerobak tak ada. Nara menurunkan ember kosong. Tali berayun lama di udara. Lalu ember itu naik sendiri — berat. Di dalamnya: payung kecil warna kuning, dan kertas basah: "Untuk yang di atas, supaya tidak kehujanan." Nara tertawa, lalu menangis sebentar. Keesokan paginya, untuk pertama kali, ia turun sendiri, membawa ember merah itu. Pakde Udin mendongak, tersenyum, dan mengangguk, seolah sudah lama menunggu. Nara meletakkan ember di samping gerobaknya.`;

const MIN_CHARS = 1;
const MAX_CHARS = 1000;

const charCount = [...STORY].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  throw new Error(
    `story must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${charCount}`,
  );
}
if (STORY.trim().length === 0) {
  throw new Error("story must not be only whitespace");
}
if (STORY.endsWith("\n")) {
  throw new Error("story must not end with a trailing newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, STORY, "utf8");

// Verify the write: the file must round-trip byte-identical, with no
// trailing newline, so the gate sees exactly the guarded story.
const written = readFileSync(outPath, "utf8");
if (written !== STORY) {
  throw new Error("entry.txt does not match the story");
}
