/**
 * Event details shown on the invitation. Edit this file to change the names,
 * date, times, venues or schedule. The rest of the invitation wording is in
 * men/index.html and women/index.html.
 */
const CONFIG = {
  // All values in this file are examples: replace them with your own.
  // Each name fills every element on the pages with the matching data-name
  // attribute.
  names: {
    groom: "العريس",
    bride: "العروس",
    groomFamily: "عائلة العريس",
    groomFather: "(اسم والد العريس)",
    brideFather: "(اسم والد العروس)"
  },

  // Start and end of the wedding (ISO 8601 with time zone), used by the
  // countdown, and the date as displayed.
  weddingISO: "2027-09-03T13:00:00+03:00",
  weddingEndISO: "2027-09-03T17:30:00+03:00",
  dateDisplay: "الجمعة 3 أيلول 2027",

  // Replace the countdown during and after the wedding.
  duringMessage: "بدأ الفرح",
  afterMessage: "تم الزفاف بحمد الله",

  // One venue per page. "location" is "latitude,longitude" and is used
  // for both the map and the directions button.
  venues: {
    men: {
      timeDisplay: "الساعة 1:30 ظهرًا",
      hall: "(اسم صالة الرجال)",
      city: "دمشق، سوريا",
      location: "33.5138,36.2765"
    },
    women: {
      timeDisplay: "الساعة 1:00 ظهرًا",
      hall: "(اسم صالة النساء)",
      city: "دمشق، سوريا",
      location: "33.5138,36.2765"
    }
  },

  // Listed in order. Leave "desc" empty to hide the second line.
  schedule: {
    men: [
      { time: "الجمعة", title: "صلاة الجمعة", desc: "في مساجد المدينة" },
      { time: "1:30",   title: "الاستقبال",   desc: "في صالة الرجال، مباشرة بعد الصلاة" },
      { time: "5:30",   title: "ختام الحفل",  desc: "" }
    ],
    women: [
      { time: "10:30", title: "الانطلاق من بيت العريس",   desc: "" },
      { time: "11:45", title: "الانطلاق من بيت العروس",  desc: "" },
      { time: "1:00",  title: "الاستقبال",           desc: "في صالة النساء" },
      { time: "5:30",  title: "ختام الحفل",         desc: "" }
    ]
  },

  // \n starts a new line.
  closingReminder: "نسعد بكم\nفحضوركم أجمل هدية."
};
