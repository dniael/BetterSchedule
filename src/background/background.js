import { fetchProfRating } from "../api/rateMyProf";
import { fetchCourseSchedule } from "../api/getCourseSchedule";

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "fetchProfRating") {
    console.log("Background received fetchProfRating for", message.profName);
    try {
      fetchProfRating(message.profName).then(sendResponse);
    } catch (err) {
        console.log("Error in fetchProfRating:", err);
      sendResponse({ success: false, error: err.message });
    }
    return true; // keep the channel open for async sendResponse
    
  } else if (message.type === "fetchCourseSchedule") {
    console.log("Background received fetchCourseSchedule for", message.courseInfo);
    try {
      fetchCourseSchedule(message.courseInfo).then(sendResponse);
    } catch (err) {
        console.log("Error in fetchCourseSchedule:", err);
      sendResponse({ success: false, error: err.message });
    }
    return true; // keep the channel open for async sendResponse
  }

  
});