function createRatingElement(nameElement, data) {
  const ratingElement = document.createElement("a");
  ratingElement.href = data.link;
  ratingElement.target = "_blank";
  ratingElement.innerText = `${nameElement.innerText} ⭐ ${data.rating.toFixed(1)}/5.0 `;
  if (nameElement) {
    nameElement.innerText = ""; // clear existing text
    nameElement.appendChild(ratingElement);
  }
}

export function addProfRating(node) {
  const nameElement = node.querySelector("div[title='Instructor(s)']")
  const name = nameElement?.innerText;
  if (!name || name.includes("TBA") || name.includes("Staff")) return;
  console.log("Found prof name:", name);

  if (localStorage.getItem(`profRating_${name}`)) {
    const cachedData = JSON.parse(localStorage.getItem(`profRating_${name}`));
    createRatingElement(nameElement, cachedData);
    return;
  }

  chrome.runtime.sendMessage(
    { type: "fetchProfRating", profName: name }
  ).then((res) => {

    if (!res) {
      console.log(`No rating found for ${name}`);
      return;
    }

    createRatingElement(nameElement, res);
    localStorage.setItem(`profRating_${name}`, JSON.stringify(res));
  })
}