const ROOM_FINDER_BASE_URL = "https://roomfinder.sfu.ca/apps/sfuroomfinder_web";

function parseRoomLocation(locationText) {

    let roomCode = locationText.split("-")[1].replace(" ", ""); // e.g. "SRYC - SRYC2600" -> "SRYC2600"
    if (roomCode.startsWith("SRY")) {
        roomCode = roomCode.slice(0, 4) + " " + roomCode.slice(4); // e.g. "SRYC2600" -> "SRYC 2600"
    }
    return roomCode;

}

export function addRoomLocationLinks(node) {
    const locationElements = node.querySelectorAll(".location_block");  
    if (!locationElements) return;

    for (const locationElement of locationElements) {
        
        const locationTimes = [];
        const targets = [];
        const multipleLocs = locationElement.querySelectorAll(".legend_multi_loc");
        const isSemiColonSeparated = locationElement.innerText.split(";").length > 1;

        if (multipleLocs.length > 0) {
            for (const loc of multipleLocs) {
                targets.push(loc);
            }
            locationTimes.push(...locationElement.innerText.split("\n").filter(line => line.includes(":")));
        } else if (isSemiColonSeparated) {
            const locationTexts = locationElement.innerText.split(";");
            console.log(locationTexts);
            locationElement.innerText = "";
            for (const locText of locationTexts) {
                const locElement = document.createElement("span");
                const trimmedLocText = locText.replace("\n", "").trim();
                locElement.innerText = trimmedLocText;
                locationElement.appendChild(locElement);
                targets.push(locElement);
            }
        } else {
            targets.push(locationElement);
        }

        for (const target of targets) {
            const loc = target.innerText;
            const locElement = target;
            locElement.innerText = "";
            if (loc.includes("TBA") || loc.includes("ONLINE")) {
                locElement.appendChild(document.createTextNode(loc));
                locElement.appendChild(document.createElement("br"));
                continue;
            }

            const roomCode = parseRoomLocation(loc);

            const roomUrl = `${ROOM_FINDER_BASE_URL}?q=${roomCode}`;

            const linkElement = document.createElement("a");
            linkElement.href = roomUrl;
            linkElement.target = "_blank";
            linkElement.innerText = `🔍 ${loc}`;
        
            locElement.appendChild(linkElement);
        }
    }
}