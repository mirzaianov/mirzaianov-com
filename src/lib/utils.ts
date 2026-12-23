import { clsx } from "clsx";
import type { ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export const formatDate = (date: string) => {
  const currentDate = Date.now();
  const normalizedDate = date.includes("T") ? date : `${date}T00:00:00`;

  const targetDate = new Date(normalizedDate).getTime();
  const timeDifference = Math.abs(currentDate - targetDate);
  const daysAgo = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

  const fullDate = new Date(normalizedDate).toLocaleString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  if (daysAgo < 1) {
    return "Today";
  }

  if (daysAgo < 7) {
    return `${fullDate} (${daysAgo}d ago)`;
  }

  if (daysAgo < 30) {
    const weeksAgo = Math.floor(daysAgo / 7);

    return `${fullDate} (${weeksAgo}w ago)`;
  }

  if (daysAgo < 365) {
    const monthsAgo = Math.floor(daysAgo / 30);

    return `${fullDate} (${monthsAgo}mo ago)`;
  }

  const yearsAgo = Math.floor(daysAgo / 365);

  return `${fullDate} (${yearsAgo}y ago)`;
};

export const formatUrl = (url: string): string =>
  url.replace(/^(?:(?<protocol>https?:\/\/)|(?<mailto>mailto:))/u, "");

export const cityToMapsLink = (cityName: string): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cityName.trim())}`;

export const shortenDate = (date: string): string => {
  if (!date.length) {
    return date;
  }

  const [month, year] = date.split(" ");

  return `${month.slice(0, 3)} ${year}`;
};
