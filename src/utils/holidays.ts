// US Federal Holidays (fixed dates)
interface HolidayDef {
  month: number; // 0-indexed
  day: number;
  name: string;
}

const FIXED_HOLIDAYS: HolidayDef[] = [
  { month: 0, day: 1, name: "New Year's Day" },
  { month: 1, day: 14, name: "Valentine's Day" },
  { month: 6, day: 4, name: "Independence Day" },
  { month: 9, day: 31, name: "Halloween" },
  { month: 10, day: 11, name: "Veterans Day" },
  { month: 11, day: 25, name: "Christmas Day" },
  { month: 11, day: 31, name: "New Year's Eve" },
];

// Compute holidays that fall on nth weekday of month
function getNthWeekday(year: number, month: number, weekday: number, n: number): number {
  let count = 0;
  for (let day = 1; day <= 31; day++) {
    const d = new Date(year, month, day);
    if (d.getMonth() !== month) break;
    if (d.getDay() === weekday) {
      count++;
      if (count === n) return day;
    }
  }
  return 1;
}

function getLastWeekday(year: number, month: number, weekday: number): number {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let day = daysInMonth; day >= 1; day--) {
    const d = new Date(year, month, day);
    if (d.getDay() === weekday) return day;
  }
  return 1;
}

export function getHolidaysForMonth(year: number, month: number): Map<number, string> {
  const holidays = new Map<number, string>();

  // Fixed holidays
  for (const h of FIXED_HOLIDAYS) {
    if (h.month === month) {
      holidays.set(h.day, h.name);
    }
  }

  // Variable holidays
  if (month === 0) {
    // MLK Day: 3rd Monday of January
    holidays.set(getNthWeekday(year, 0, 1, 3), "Martin Luther King Jr. Day");
  }
  if (month === 1) {
    // Presidents Day: 3rd Monday of February
    holidays.set(getNthWeekday(year, 1, 1, 3), "Presidents' Day");
  }
  if (month === 4) {
    // Memorial Day: Last Monday of May
    holidays.set(getLastWeekday(year, 4, 1), "Memorial Day");
  }
  if (month === 8) {
    // Labor Day: 1st Monday of September
    holidays.set(getNthWeekday(year, 8, 1, 1), "Labor Day");
  }
  if (month === 10) {
    // Thanksgiving: 4th Thursday of November
    holidays.set(getNthWeekday(year, 10, 4, 4), "Thanksgiving");
  }

  return holidays;
}
