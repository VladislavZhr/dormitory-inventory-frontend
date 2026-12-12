// Обмеження вихідних файлів (п. 4.5.2 ТЗ): один файл XLSX розміром не більше 4 МіБ.
// Загальний звіт перевіряє сервер; файли, що формуються в браузері, перевіряються тут.
export const EXPORT_MAX_BYTES = 4 * 1024 * 1024; // 4 МіБ (4 194 304 байти)

export function assertExportSize(byteLength: number): void {
  if (byteLength > EXPORT_MAX_BYTES) {
    throw new Error("Розмір файлу звіту перевищує допустимі 4 МіБ (4 194 304 байти)");
  }
}
