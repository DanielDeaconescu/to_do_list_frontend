export function secondsToHours(seconds) {
    seconds = Number(seconds);
    const h = Math.floor(seconds / (60 * 60));
    const m = Math.floor(seconds % (60 * 60) / 60);
    const s = Math.floor(seconds % (60 * 60) % 60);

    const hDisplay = h > 0 ? h + (h == 1 ? " hour, " : " hours, ") : "";
    const mDisplay = m > 0 ? m + (m == 1 ? " minute, " : " minutes, ") : "";
    const sDisplay = s > 0 ? s + (s == 1 ? " second, " : " seconds ") : "";

    return hDisplay + mDisplay + sDisplay;
}