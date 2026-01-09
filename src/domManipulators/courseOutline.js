import { parseHeaderData, parseCourseCode } from "../utils/parsers.js";

const COURSE_OUTLINE_BASE_URL = "https://www.sfu.ca/outlines.html";

export function addCourseOutlineLink(node) {
    const { courseTitle, courseSession } = parseHeaderData(node);
    const { type, number } = parseCourseCode(node); 

    const outlineUrl = `${COURSE_OUTLINE_BASE_URL}?${courseSession}/${courseTitle}/${number}`;
    
    const linkElement = node.querySelector(".leftnclear");
    linkElement.innerText = "";
    const outlineLink = document.createElement("a");
    outlineLink.href = outlineUrl;
    outlineLink.target = "_blank";
    const linkTextElement = document.createElement("strong");
    linkTextElement.innerText = `${type} ${number} ↗️`;
    outlineLink.appendChild(linkTextElement);
    linkElement.appendChild(outlineLink);
}