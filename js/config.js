/**
 * Event details shown on the invitation. Edit this file to change the names,
 * date, times, venues or schedule. The rest of the invitation wording is in
 * men/index.html and women/index.html.
 */
const CONFIG = {
  // Placeholders: replace them with the real names. Each one fills every
  // element on the pages with the matching data-name attribute.
  names: {
    groom: "العريس",
    bride: "العروس",
    groomFamily: "عائلة العريس",
    groomParents: "أسرة السيد (اسم والد العريس)",
    brideFather: "(اسم والد العروس)"
  },

  // Countdown target (ISO 8601 with time zone) and the date as displayed.
  weddingISO: "2027-09-03T13:00:00+03:00",
  dateDisplay: "03.09.2027",

  // One venue per page. "map" is a Google Maps embed link: q=latitude,longitude.
  venues: {
    men: {
      timeDisplay: "الساعة 01:30 ظهرًا",
      hall: "(اسم صالة الرجال)",
      city: "دمشق، سوريا",
      map: "https://www.google.com/maps?q=33.5138,36.2765&z=16&output=embed"
    },
    women: {
      timeDisplay: "الساعة 01:00 ظهرًا",
      hall: "(اسم صالة النساء)",
      city: "دمشق، سوريا",
      map: "https://www.google.com/maps?q=33.5138,36.2765&z=16&output=embed"
    }
  },

  // Listed in order. Leave "desc" empty to hide the second line.
  schedule: {
    men: [
      { time: "الجمعة", title: "صلاة الجمعة", desc: "في مساجد المدينة" },
      { time: "١:٣٠",   title: "الاستقبال",   desc: "في صالة الرجال، مباشرة بعد الصلاة" },
      { time: "٥:٣٠",   title: "ختام الحفل",  desc: "" }
    ],
    women: [
      { time: "١٠:٣٠", title: "الانطلاق من بيت العريس",   desc: "" },
      { time: "١١:٤٥", title: "الانطلاق من بيت العروس",  desc: "" },
      { time: "١:٠٠",  title: "الاستقبال",           desc: "في صالة النساء" },
      { time: "٥:٣٠",  title: "ختام الحفل",         desc: "" }
    ]
  },

  // \n starts a new line.
  closingReminder: "نسعد بكم\nفحضوركم أجمل هدية."
};
