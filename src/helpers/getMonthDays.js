export function getMonthDays(month, year) {
    let date = new Date(year, month, 1);
    let days = [];
    while (date.getMonth() === month) {
        const now =  new Date(date);
        days.push({
            dayNumber: now.getDate(),
            year: now.getFullYear(),
            month: now.getMonth() + 1,
            weekday: now.getDay() 
        });
        date.setDate(date.getDate() + 1);
    }
    return days;
}