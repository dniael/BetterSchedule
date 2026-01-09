import { addCourseOutlineLink } from "../domManipulators/courseOutline.js";
import { addRoomLocationLinks } from "../domManipulators/roomFinder.js";
import { addProfRating } from "../domManipulators/profRating.js";
import { CalendarBuilder } from "../utils/CalendarBuilder.js";
import { addDownloadCalendarButton } from "../domManipulators/calendarButton.js";

document.body.onload = () => {

    const builder = new CalendarBuilder();
    
    const observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            for (const node of mutation.addedNodes) {
                if (node instanceof Element) {
                    addCourseOutlineLink(node);
                    addRoomLocationLinks(node);
                    addProfRating(node);
                }
            }

            for (const node of mutation.removedNodes) {
                // remove events from calendar when classes are removed from myschedule
                if (node instanceof Element) {
                    builder.removeEventByNode(node);
                    builder.buildICS();
                    console.log("Current calendar events:", builder.events);
                }
            }
        }
    });

    addDownloadCalendarButton();

    window.addEventListener("downloadCalendar", async () => {
        const courses = document.getElementsByClassName("course_box");
        for (const course of courses) {
            if (course.classList.contains("to_drop")) continue; // skip dropped courses
            await builder.addEventFromNode(course);
        }

        builder.download();
    });

    // we will know we are on the schedule page if the legend_box div (classes list) begins to have children (classes) added to it 
    observer.observe(document.getElementById("legend_box"), {
        childList: true
    });
}