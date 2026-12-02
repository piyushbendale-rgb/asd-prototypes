import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { Moment } from 'moment-timezone';
import duration from 'dayjs/plugin/duration';
import { TIMEZONE_ABBREVIATIONS } from '@/utils/timezone-abbreviations';
dayjs.extend(duration);
dayjs.extend(utc);

export function getCurrentDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}

export const formatDate = (isoDateString: string | number): string => {
  const date = new Date(isoDateString);
  if (isNaN(date.getTime())) {
    return ''; // Return an empty string if the date is invalid
  }
  const month = date.getUTCMonth() + 1; // getUTCMonth() is zero-based
  const day = date.getUTCDate();
  const year = date.getUTCFullYear();
  return `${month}/${day}/${year}`;
};

export const getUTCDate = (dateString: string): string => {
  if (dateString === '') return '';
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'UTC',  // Set timeZone to 'UTC'
    timeZoneName: 'short', // To include the UTC timezone abbreviation (e.g., UTC, GMT)
  });
};

export const getDateRangeOfMonth = (referenceDate: Date = new Date()): { startDate: string, endDate: string } => {
  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is zero-based, so add 1
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const startDate = new Date(referenceDate);
  startDate.setMonth(startDate.getMonth() - 1); // Go back one month
  startDate.setDate(startDate.getDate() + 1); // Set to the next day of the previous month

  const endDate = new Date(referenceDate);

  return {
    startDate: formatDate(startDate),
    endDate: formatDate(endDate)
  };
};

export const isValidDate = (dateString: any) => {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};

export const dateCompare = (date1: any, date2?: any) => new Date(date1) > new Date(date2);

export const dateDiff = (date1: string, date2?: string) => {
  const d1 = new Date(date1).getTime();
  const d2 = (date2 ? new Date(date2) : new Date()).getTime();
  return Math.floor(Math.abs(d2 - d1) / (1000 * 60 * 60 * 24));;
};

export const getYesterday = () => new Date(new Date().setDate(new Date().getDate() - 1)).toISOString();


export function formatElapsedTime(seconds: number | null): string {
  if (seconds === null) {
    return '';
  }

  const d = dayjs.duration(seconds, 'seconds');

  const days = Math.floor(d.asDays());
  const h = d.hours();
  const m = d.minutes();
  const s = d.seconds();

  if (days > 0) {
    return `${days}d ${h}h ${m}m ${s}s`;
  } else if (h > 0) {
    return `${h}h ${m}m ${s}s`;
  } else if (m > 0) {
    return `${m}m ${s}s`;
  } else {
    return `${s}s`;
  }
}

export const getNotificationDate = (createdAt: string | null): string => {
  if (!createdAt) return '';

  const created = dayjs(createdAt);
  const now = dayjs();

  const minutes = now.diff(created, 'minute');

  if (minutes < 60) return `${minutes}m ago`;

  const hours = now.diff(created, 'hour');

  if (hours < 24) return `${hours}h ago`;

  return created.format('MM/DD/YYYY');
};

// Formats a zoned moment as time + timezone abbreviation, e.g. "09:00 PM IST" or "09:00 PM ART".
export const formatTimeWithZone = (time: Moment, format = 'hh:mm A'): string => {
  const formattedTime = time.format(format);
  const abbreviation = time.format('z');

  // A named abbreviation (IST, EST) is used exactly as moment prints it
  if (!/^[+-]\d+$/.test(abbreviation)) return `${formattedTime} ${abbreviation}`;

  // tzdata prints some zones as a numeric offset (-03); use the legacy name (ART) when the zone
  // has one, otherwise keep the offset — see timezone-abbreviations.ts
  const legacyAbbreviation = TIMEZONE_ABBREVIATIONS[time.tz() ?? '']?.[abbreviation];
  return `${formattedTime} ${legacyAbbreviation ?? abbreviation}`;
};

// "Last N days" in UTC: yesterday (UTC) back N days, from one reference point
export const getUTCDateRangeByPeriod = (period: number) => {
  const endDate = dayjs.utc().subtract(1, 'day');
  return {
    startDate: endDate.subtract(period - 1, 'day').format('YYYY-MM-DD'),
    endDate: endDate.format('YYYY-MM-DD'),
  };
};
