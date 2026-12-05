const pad = (n) => String(n).padStart(2, '0')

const toIcsDate = (iso) => iso.replaceAll('-', '')

const nextDayIso = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  const next = new Date(Date.UTC(y, m - 1, d + 1))
  return `${next.getUTCFullYear()}-${pad(next.getUTCMonth() + 1)}-${pad(next.getUTCDate())}`
}

const escapeIcs = (text = '') =>
  text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')

const timestamp = () => {
  const now = new Date()
  return (
    `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}` +
    `T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`
  )
}

/**
 * Builds an all-day .ics event and downloads it.
 * endIso is the last day of the event (inclusive); defaults to startIso.
 */
export function downloadCalendarEvent({ title, description, location = '', startIso, endIso = startIso, filename = 'save-the-date.ics' }) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Riwaaz//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${toIcsDate(startIso)}-${Math.random().toString(36).slice(2)}@riwaaz`,
    `DTSTAMP:${timestamp()}`,
    `DTSTART;VALUE=DATE:${toIcsDate(startIso)}`,
    `DTEND;VALUE=DATE:${toIcsDate(nextDayIso(endIso))}`,
    `SUMMARY:${escapeIcs(title)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `LOCATION:${escapeIcs(location)}`,
    'TRANSP:TRANSPARENT',
    'BEGIN:VALARM',
    'TRIGGER:-P14D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs(title)} is two weeks away`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** Link that opens a prefilled all-day event in Google Calendar. */
export function googleCalendarUrl({ title, description, location = '', startIso, endIso = startIso }) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details: description,
    location,
    dates: `${toIcsDate(startIso)}/${toIcsDate(nextDayIso(endIso))}`,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}
