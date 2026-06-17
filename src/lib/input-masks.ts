export function formatCpf(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export function isCompleteCpf(value: string): boolean {
  return /^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(value);
}

export function isValidCpf(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  const calcDigit = (length: number) => {
    let sum = 0;
    for (let i = 0; i < length; i++) {
      sum += Number(digits[i]) * (length + 1 - i);
    }
    const remainder = sum % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  };

  if (calcDigit(9) !== Number(digits[9])) return false;
  return calcDigit(10) === Number(digits[10]);
}

export function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function isCompletePhone(value: string): boolean {
  return /^\(\d{2}\) \d{5}-\d{4}$/.test(value);
}

export function formatBirthDate(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 8);

  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

export function isCompleteBirthDate(value: string): boolean {
  return /^\d{2}\/\d{2}\/\d{4}$/.test(value);
}

export function isValidBirthDate(value: string): boolean {
  if (!isCompleteBirthDate(value)) return false;

  const [day, month, year] = value.split("/").map(Number);
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return false;
  }

  const today = new Date();
  const hadBirthdayThisYear =
    today.getMonth() > month - 1 ||
    (today.getMonth() === month - 1 && today.getDate() >= day);
  const age = today.getFullYear() - year - (hadBirthdayThisYear ? 0 : 1);

  return age >= 18 && age <= 120;
}

export function getBirthDateError(value: string): string | null {
  if (value.length < 10) return null;
  if (isValidBirthDate(value)) return null;

  const [day, month, year] = value.split("/").map(Number);
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return "Data de nascimento inválida.";
  }

  const today = new Date();
  const hadBirthdayThisYear =
    today.getMonth() > month - 1 ||
    (today.getMonth() === month - 1 && today.getDate() >= day);
  const age = today.getFullYear() - year - (hadBirthdayThisYear ? 0 : 1);

  if (age < 18) return "É necessário ter 18 anos ou mais.";
  return "Data de nascimento inválida.";
}

export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ").trim();
}

export function formatCardExpiry(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function isValidCardExpiry(value: string): boolean {
  if (!/^\d{2}\/\d{2}$/.test(value)) return false;

  const [month, yearSuffix] = value.split("/").map(Number);
  if (month < 1 || month > 12) return false;

  const year = 2000 + yearSuffix;
  const expiry = new Date(year, month, 0, 23, 59, 59, 999);
  return expiry >= new Date();
}

export type CardBrand = "visa" | "mastercard" | "elo";

const ELO_PREFIXES = [
  "401178",
  "401179",
  "431274",
  "438935",
  "451416",
  "457393",
  "457631",
  "457632",
  "504175",
  "506699",
  "627780",
  "636297",
  "636368",
  "650031",
  "650032",
  "650033",
  "650035",
  "650036",
  "650037",
  "650038",
  "650039",
  "650485",
  "650486",
  "650487",
  "650488",
  "650489",
  "650490",
  "650491",
  "650492",
  "650493",
  "650494",
  "650495",
  "650496",
  "650497",
  "650498",
  "650499",
  "650500",
  "650501",
  "650502",
  "650503",
  "650504",
  "650505",
  "650506",
  "650507",
  "650508",
  "650509",
  "650510",
  "650511",
  "650512",
  "650513",
  "650514",
  "650515",
  "650516",
  "650517",
  "650518",
  "650519",
  "650520",
  "650521",
  "650522",
  "650523",
  "650524",
  "650525",
  "650526",
  "650527",
  "650528",
  "650529",
  "650530",
  "650531",
  "650532",
  "650533",
  "650534",
  "650535",
  "650536",
  "650537",
  "650538",
  "651652",
  "651653",
  "651654",
  "655000",
  "655001",
  "655002",
  "655003",
  "655004",
  "655005",
  "655006",
  "655007",
  "655008",
  "655009",
  "655010",
  "655011",
  "655012",
  "655013",
  "655014",
  "655015",
  "655016",
  "655017",
  "655018",
  "655019",
  "655021",
  "655022",
  "655023",
  "655024",
  "655025",
  "655026",
  "655027",
  "655028",
  "655029",
  "655030",
  "655031",
  "655032",
  "655033",
  "655034",
  "655035",
  "655036",
  "655037",
  "655038",
  "655039",
  "655040",
  "655041",
  "655042",
  "655043",
  "655044",
  "655045",
  "655046",
  "655047",
  "655048",
  "655049",
  "655050",
  "655051",
  "655052",
  "655053",
  "655054",
  "655055",
  "655056",
  "655057",
  "655058",
];

export function detectCardBrand(cardNumber: string): CardBrand | null {
  const digits = cardNumber.replace(/\D/g, "");
  if (digits.length < 1) return null;

  for (const prefix of ELO_PREFIXES) {
    if (digits.startsWith(prefix)) return "elo";
  }

  if (digits.startsWith("5067") || digits.startsWith("509")) return "elo";

  if (digits.length >= 4 && ELO_PREFIXES.some((prefix) => prefix.startsWith(digits))) {
    return "elo";
  }

  if (digits.startsWith("4")) return "visa";

  if (/^5[1-5]/.test(digits)) return "mastercard";

  if (digits.startsWith("2")) {
    const bin4 = Number(digits.slice(0, 4));
    if (digits.length >= 4 && (bin4 < 2221 || bin4 > 2720)) return null;
    return "mastercard";
  }

  return null;
}

export function isCompleteCardNumber(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 13 && digits.length <= 16;
}

export function isValidCardNumber(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  if (!isCompleteCardNumber(value)) return false;

  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
