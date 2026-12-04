import { graduationConfig } from '../data/graduationConfig';

function formatIcsDate(isoString: string): string {
  const date = new Date(isoString);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function downloadGraduationIcs(): void {
  const { event, graduate, concept } = graduationConfig;
  const start = formatIcsDate(event.isoDate);
  const end = formatIcsDate(event.endIsoDate);
  const now = formatIcsDate(new Date().toISOString());

  const summary = `Lễ Tốt Nghiệp — ${graduate.displayName}`;
  const location = `${event.venueName}, ${event.address}, ${event.city}`;
  const description = `${concept.name} — ${concept.subtitle}\\n${graduate.invitationMessage}\\nTrang phục gợi ý: ${event.dressCode}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Chuong Cuoi//Thiep Moi Tot Nghiep//VI',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:le-tot-nghiep-2026-${start}@chuongcuoi.local`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${description}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'le-tot-nghiep-lam-chi-loc-2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function buildGoogleCalendarUrl(): string {
  const { event, graduate, concept } = graduationConfig;
  const start = formatIcsDate(event.isoDate);
  const end = formatIcsDate(event.endIsoDate);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Lễ Tốt Nghiệp — ${graduate.displayName}`,
    dates: `${start}/${end}`,
    details: `${concept.name} — ${concept.subtitle}\n\n${graduate.invitationMessage}\nTrang phục gợi ý: ${event.dressCode}`,
    location: `${event.venueName}, ${event.address}, ${event.city}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
