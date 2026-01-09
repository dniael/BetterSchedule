export function parseHeaderData(node) {
    const header = node.querySelector(".header_cell");

    const courseTitle = header.querySelector(".course_title")?.innerText.replace(" ", "/"); // e.g. "CMPT 225" -> "CMPT/225"
    const courseSession = header.querySelector(".term_label")?.innerText.slice(0, -2).replace(" ", "/"); // e.g. "2025 Fall: " -> "2025/Fall"

    return { courseTitle, courseSession };
}

export function parseCourseCode(node) {
    const code = node.querySelector(".leftnclear").innerText;

    const type = code.split(" ")[0];
    const number = code.split(" ")[1];

    return { type, number };
}
