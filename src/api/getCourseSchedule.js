const BASE_URL = "https://www.sfu.ca/bin/wcm/course-outlines";

export async function fetchCourseSchedule({ courseTitle, courseSession, number }) {
    const url = `${BASE_URL}?${courseSession}/${courseTitle}/${number}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data.courseSchedule || [];
    } catch (error) {
        console.error("Error fetching course schedule:", error);
        return [];
    }
}
