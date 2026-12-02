export function bucharestTimeFormat(utcDate) {
    const bucharestTime = new Intl.DateTimeFormat("ro-Ro", {
        timeZone: "Europe/Bucharest",
        dateStyle: "short",
        timeStyle: "medium"
    }).format(utcDate);

    return bucharestTime;
}