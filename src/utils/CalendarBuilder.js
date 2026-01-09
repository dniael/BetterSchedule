import { parseHeaderData, parseCourseCode } from "../utils/parsers.js";

export class CalendarBuilder {
    
    constructor() {
        this.events = [];
        this.daysMap = {
            Mo: "MO", Tu: "TU", We: "WE", Th: "TH", Fr: "FR", Sa: "SA", Su: "SU",
            Mon: "Mo", Tue: "Tu", Wed: "We", Thu: "Th", Fri: "Fr", Sat: "Sa", Sun: "Su"
        };
    }

    addEvent(eventData) {
        this.events.push(eventData);
    }
    
    async addEventFromNode(node) {
        const { courseTitle, courseSession } = parseHeaderData(node);
        const { type, number } = parseCourseCode(node); 

        const res = await chrome.runtime.sendMessage({
            type: "fetchCourseSchedule",
            courseInfo: { courseTitle, courseSession, number }
        });

        res.forEach(event => this.addEvent({...event, type, courseTitle: courseTitle.replace("/", " "), year: courseSession.split("/")[0]}));

        const tutOrLab = [...node.querySelectorAll("leftnclear.type_block")].find(
            mode => mode.innerText.includes("TUT") || mode.innerText.includes("LAB")
        );

        if (!tutOrLab) return;

        const classTimes = node.querySelector(".header_cell").innerText.split("\n");

        const tutorialOrLabTime = classTimes[classTimes.length - 2]; // second last line because tut/lab times are last and last line is empty because of splitting by \n

        // todo
    
    }

    removeEvent(index) {
        if (index >= 0 && index < this.events.length) {
            this.events.splice(index, 1);
        }
    }

    removeEventByNode(node) {
        const { courseTitle } = parseHeaderData(node);
        console.log(courseTitle);
        this.events = this.events.filter(event => event.courseTitle !== courseTitle);
        console.log(this.events);
    }

    buildICS() {

        const getFirstRecurrenceDate = (startDateStr, recurrenceDays) => {
            const startDate = new Date(startDateStr);
            const dayCodes = {
                Su: 0, Mo: 1, Tu: 2, We: 3, Th: 4, Fr: 5, Sa: 6
            };

            const recurrenceDayNums = recurrenceDays.map(day => dayCodes[day]);

            // Find the next date that matches one of the recurrence days
            while (!recurrenceDayNums.includes(startDate.getDay())) {
                startDate.setDate(startDate.getDate() + 1);
            }

            return startDate;
        };


        const formatDate = (dateStr) =>
            new Date(dateStr).toISOString().slice(0, 10).replace(/-/g, ""); // YYYYMMDD

        const formatTime = (timeStr) => {
            const [hour, minute] = timeStr.split(":");
            return hour.padStart(2, "0") + minute.padStart(2, "0") + "00";
        }

        let icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\n`;

        this.events.forEach((event) => {
            if (event.days === '') return;

            const recurrenceDays = event.days
                .split(", ")
                .map((day) => this.daysMap[day])
                .join(",");

            const recurrenceDayLabels = event.days.split(", ");
            const firstRecurrenceDate = getFirstRecurrenceDate(event.startDate, recurrenceDayLabels);

            const startDate = formatDate(firstRecurrenceDate);
            const endDate = formatDate(event.endDate);
            const startTime = formatTime(event.startTime);
            const endTime = formatTime(event.endTime);

            icsContent += `BEGIN:VEVENT
DTSTART;TZID=America/Vancouver:${startDate}T${startTime}
DTEND;TZID=America/Vancouver:${startDate}T${endTime}
RRULE:FREQ=WEEKLY;BYDAY=${recurrenceDays};UNTIL=${endDate}T${endTime}
SUMMARY:${event.courseTitle} ${event.type} at ${event.campus}
`;

            icsContent += `EXDATE:${event.year}0217T090000,
${event.year}0418T090000,
${event.year}0519T090000,
${event.year}0701T090000,
${event.year}0804T090000,
${event.year}0901T090000,
${event.year}0930T090000,
${event.year}1013T090000,
${event.year}1111T090000\n`;
            

            if (event.alarmMinutesBefore) {
                icsContent += `BEGIN:VALARM
TRIGGER:-PT${event.alarmMinutesBefore}M
ACTION:DISPLAY
DESCRIPTION:Reminder for ${event.sectionCode}
END:VALARM
`;
            }

            icsContent += `END:VEVENT\n`;
        });

        icsContent += `END:VCALENDAR`;
        return icsContent;  
    }

    download(filename = "myschedule.ics") {
        const ics = this.buildICS();
        const blob = new Blob([ics], { type: "text/calendar" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
        this.events = []; // clear events after download
    }
}