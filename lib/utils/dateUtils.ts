import { format, startOfMonth, endOfMonth, eachDayOfInterval, getDay, addMonths, subMonths } from "date-fns";
import { es } from "date-fns/locale";

export const formatDate = (date: Date | string, formatStr: string = "dd/MM/yyyy"): string => {
  const dateObj = typeof date === "string" ? new Date(date) : date;
  return format(dateObj, formatStr, { locale: es });
};

export const getMonthDays = (year: number, month: number) => {
  const firstDay = startOfMonth(new Date(year, month));
  const lastDay = endOfMonth(new Date(year, month));
  const days = eachDayOfInterval({ start: firstDay, end: lastDay });
  
  const firstDayOfWeek = getDay(firstDay);
  const emptyDays = Array(firstDayOfWeek).fill(null);
  
  return [...emptyDays, ...days];
};

export const getMonthName = (month: number, year: number): string => {
  const date = new Date(year, month);
  return format(date, "MMMM yyyy", { locale: es });
};

export const addMonth = (date: Date): Date => {
  return addMonths(date, 1);
};

export const subtractMonth = (date: Date): Date => {
  return subMonths(date, 1);
};

export const isSameDay = (date1: Date | string, date2: Date | string): boolean => {
  const d1 = typeof date1 === "string" ? new Date(date1) : date1;
  const d2 = typeof date2 === "string" ? new Date(date2) : date2;
  return d1.toDateString() === d2.toDateString();
};

export const isDateInRange = (date: Date | string, start: string, end: string): boolean => {
  const d = typeof date === "string" ? new Date(date) : date;
  const startDate = new Date(start);
  const endDate = new Date(end);
  return d >= startDate && d <= endDate;
};

