/**
 * Exempel-funktioner som exponeras av GAS-biblioteket.
 *
 * I GAS anropas dessa via bibliotekets namnrymd:
 *   const msg = MyLib.greet("Världen");
 *
 * Namnrymden sätts av konsumentprojektet när det lägger till biblioteket
 * i GAS (via Script ID). "MyLib" är bara ett förslag på namn.
 */

/**
 * Hälsar på en person med namn.
 * @param name Personens namn
 * @returns En hälsningsfras
 */
export function greet(name: string): string {
  return `Hej, ${name}! Välkommen till GAS-biblioteket.`;
}

/**
 * Beräknar summan av en lista med tal.
 * @param numbers Lista med tal
 * @returns Summan av alla tal
 */
export function sum(numbers: number[]): number {
  return numbers.reduce((acc, n) => acc + n, 0);
}

/**
 * Formaterar ett datum som sträng.
 * @param date Datumet att formatera
 * @param format Formatmall med YYYY, MM, DD som platshållare
 * @returns Formaterad datumsträng
 *
 * @example
 * formatDate(new Date(), 'YYYY-MM-DD') // => "2024-01-15"
 */
export function formatDate(date: Date, format: string): string {
  const year = date.getFullYear().toString();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');

  return format
    .replace('YYYY', year)
    .replace('MM', month)
    .replace('DD', day);
}
