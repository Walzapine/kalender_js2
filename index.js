const today = new Date();
//Tag im Monat(1-31)
const day = today.getDate(); //z.B. 23
//Monat(0-11 inJS)
const monthIndex = today.getMonth(); // 0=Januar, 1=Februar,....
//Jahr
const year = today.getFullYear(); // z.B. 2026
//Wochentag(0-6 in JS)
const weekdayIndex = today.getDay(); // 0=Sonntag, 10Montag,...

//JS Namen statt zahlen

const weekdayNames = [
    "Sonntag",
    "Montag",
    "Dienstag",
    "Mittwoch",
    "Donnerstag",
    "Freitag",
    "Samstag"
];

const monthNames = [
    "Jannuar",
    "Februar",
    "März",
    "April",
    "Mai",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober", 
    "November",
    "Dezember"
];

const weekdayName = weekdayNames[weekdayIndex];
const monthName = monthNames[monthIndex];

//Wenn weekdayIndex = 2, dann ist weekdayName = "Dienstag"

const nth = Math.floor((day -1) /7) +1;
//nth ist 1,2,3,4 oder 5

const nthWords = ["erste", "zweite", "dritte", "vierte", "fünfte"];
const nthWord = nthWords[nth -1];
//Wenn nth=2, ist nthWord ="zweite"

//Feiertage
let feiertagText = "kein gesetzlicher Feiertag";

if (
    (day === 1 && monthIndex === 0)  ||   //1.Januar
    (day === 3 && monthIndex === 3)  ||
    (day === 6 && monthIndex === 3)  ||
    (day === 1 && monthIndex === 4)  ||
    (day === 14 && monthIndex === 4) ||
    (day === 25 && monthIndex === 4) ||
    (day === 4 && monthIndex === 5)  ||
    (day === 3 && monthIndex === 9)  ||
    (day === 25 && monthIndex ===11) ||
    (day === 26 && monthIndex ===11)
) {
    feiertagText = "ein gestzlicher Feiertag";
}

//Der {Datum ausgeschrieben} ist ein {Wochentag} und zwar der {wieviele} {Wochentag} 
// im Monat {Monatsname} des Jahres {Jahreszahl}. Heute ist {ein/kein} gesetzlicher Feiertag
const infoText = `Der ${day}. ${monthName} ${year} ist ein ${weekdayName} und zwar der ${nthWord} ${weekdayName} im Monat ${monthName} des Jahres ${year}. Heute ist ${feiertagText}.`;

//Such das <p> mit id="info-text" und ersetze den Text
const infoElement = document.getElementById("info-text");
infoElement.textContent = infoText;
//Text immer aktuell, wenn Seite geladen wird

//Überschrift und Titel dynamisch
//Überschrift <h1>
const pageTitleElement = document.getElementById("page-title");
pageTitleElement.textContent = `Kalenderblatt vom ${day}. ${monthName} ${year}`;

//Titel
document.title = `Kalenderblatt vom ${day}. ${monthName} ${year}`;

//Monatsüberschrift <h2>
const monthHeadingElement = document.getElementById("month-heading");
monthHeadingElement.textContent = `${monthName} ${year}`;


// Kalenderlogik

// Tag des aktuellen Monats
const firstOfMonth = new Date(year, monthIndex, 1);

// Wochentag des ersten Tages
let firstWeekday = firstOfMonth.getDay();

// Montag = 0
firstWeekday = (firstWeekday + 6) % 7;

// Startdatum berechnen
const calendarStart = new Date(year, monthIndex, 1 - firstWeekday);

// 42 Tage
const totalDays = 42;

function renderCalendar() {
    const calendarBody = document.getElementById("calendar-body");

    //Alle Inhalte löschen falls schon mal gerendert
    calendarBody.innerHTML = "";

    //Startdatum kopieren um currentDate jeden Tag zu erhöhen
    let currentDate = new Date(calendarStart);

    for (let i = 0; i < totalDays; i++) {

        //Wenn i durch 7 teilbar ist - neue Woche neue tr Zeile
        if (i % 7 === 0) {
            var row = document.createElement("tr");
            calendarBody.appendChild(row);
        }

        const cell = document.createElement("td");
        cell.textContent = currentDate.getDate();

        //Tage aus anderem Monat leicht ausgrauen
        if (currentDate.getMonth() !== monthIndex) {
            cell.classList.add("other-month");
        }

        //Heute makieren
        if (
            currentDate.getDate() === day &&
            currentDate.getMonth() === monthIndex &&
            currentDate.getFullYear() === year
        ) {
            cell.classList.add("today");
        }

        //Samstag/ Sonntag einfärben
        const jsWeekday = currentDate.getDay();

        if (jsWeekday === 6) {
            cell.classList.add("blue");
        } else if (jsWeekday === 0) {
            cell.classList.add("red");
        }

        //Andre´s Geburtstag zufügen
        if (currentDate.getDate() === 6 && currentDate.getMonth() === 7) {
            cell.classList.add("holiday");
        }

        //Zelle in die aktuelle Zeile hängen
        row.appendChild(cell);

        //currentDate um einen Tag erhöhen
        currentDate.setDate(currentDate.getDate() + 1);
    }
}

// Seite geladen → Kalender zeichnen
document.addEventListener("DOMContentLoaded", function () {
    renderCalendar();
});