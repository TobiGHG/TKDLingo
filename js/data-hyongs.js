/* TKDLingo — Exact 1:1 Hyong Repository (19 Classical Hyongs + Günsu = 20 Forms, 843 Steps) */
(function (global) {
  'use strict';

  const STANCES = {
  "NARANI": {
    "koreanName": "Narani Sogi",
    "germanName": "Parallelstellung",
    "weightSplit": "50 / 50"
  },
  "MOA": {
    "koreanName": "Moa Sogi",
    "germanName": "Geschlossene Stellung",
    "weightSplit": "50 / 50"
  },
  "CHONGUL": {
    "koreanName": "Chongul Sogi",
    "germanName": "Gangstellung",
    "weightSplit": "50 / 50"
  },
  "HUGUL": {
    "koreanName": "Hugul Sogi",
    "germanName": "L-Stellung",
    "weightSplit": "30 / 70"
  },
  "KIMA": {
    "koreanName": "Kima Sogi",
    "germanName": "Reiterstellung",
    "weightSplit": "50 / 50"
  },
  "DIT_BAL": {
    "koreanName": "Dit-Bal Sogi",
    "germanName": "Hinterfußstand",
    "weightSplit": "10 / 90"
  },
  "DOLRA_DIT_BAL": {
    "koreanName": "Dolra Dit-Bal Sogi",
    "germanName": "Eingedrehter Hinterfußstand",
    "weightSplit": "30 / 70"
  },
  "KYOCHA": {
    "koreanName": "Kyocha Sogi",
    "germanName": "Kreuzstellung",
    "weightSplit": "50 / 50"
  },
  "NACHUO": {
    "koreanName": "Nachuo Sogi",
    "germanName": "Vertiefte Gangstellung",
    "weightSplit": "50 / 50"
  },
  "SOOJIK": {
    "koreanName": "Soojik Sogi",
    "germanName": "Vertikalstellung",
    "weightSplit": "40 / 60"
  },
  "GOBURYO": {
    "koreanName": "Goburyo Sogi",
    "germanName": "Einbeinstand",
    "weightSplit": "100 / 0"
  },
  "OEBAL": {
    "koreanName": "Oebal Sogi",
    "germanName": "Einbeinstand am Knie",
    "weightSplit": "100 / 0"
  },
  "MUREUP": {
    "koreanName": "Mureup Sogi",
    "germanName": "Kniestand",
    "weightSplit": "50 / 50"
  }
};
  const ALL_FORMS = [
  {
    "id": "chon_ji",
    "number": 1,
    "isSpecialForm": false,
    "name": "Chon-Ji",
    "movementCount": 19,
    "beltId": "10kup",
    "beltLabel": "Weiß (10. Kup)",
    "accentColor": "#58CC02",
    "shortMeaning": "Himmel und Erde",
    "description": "Die 1. Hyong hat 19 Bewegungen. Chon-Ji steht für den Anfang und heißt „Himmel und Erde“.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Hugul Chungdan Anpalmok Yop Makki",
        "german": "Mittelblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Hugul Chungdan Anpalmok Yop Makki",
        "german": "Mittelblock mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Hugul Chungdan Anpalmok Yop Makki",
        "german": "Mittelblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Hugul Chungdan Anpalmok Yop Makki",
        "german": "Mittelblock mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung (Schritt zurück)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung (Schritt zurück)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "dan_gun",
    "number": 2,
    "isSpecialForm": false,
    "name": "Dan-Gun",
    "movementCount": 21,
    "beltId": "9kup",
    "beltLabel": "Weiß-Gelb (9. Kup)",
    "accentColor": "#1CB0F6",
    "shortMeaning": "Gründer Koreas (2333 v. Chr.)",
    "description": "Die 2. Hyong hat 21 Bewegungen. Dan-Gun hat 2333 v. Chr. Korea gegründet, das damalige Königreich Go-Joseon. Alle Fauststöße werden hoch ausgeführt, um das Erklimmen der Berge durch Dan-Gun zu symbolisieren.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Hugul Ssang Palmok Makki",
        "german": "Zwillingsblock in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Hugul Ssang Palmok Makki",
        "german": "Zwillingsblock in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit links in der Gangstellung (Stellung beibehalten)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Hugul Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Hugul Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "do_san",
    "number": 3,
    "isSpecialForm": false,
    "name": "Do-San",
    "movementCount": 24,
    "beltId": "8kup",
    "beltLabel": "Gelb (8. Kup)",
    "accentColor": "#F2B705",
    "shortMeaning": "Patriot Ahn Chang-Ho",
    "description": "Die 3. Hyong hat 24 Bewegungen. Do-San (Ahn Chang-Ho) war Patriot, der sich u. a. der Unabhängigkeitsbewegung in Korea (1910–1945) widmete.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Chongul Sangdan Pakkatpalmok Yop Makki",
        "german": "Block nach außen mit der Außenseite des linken Unterarms in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Sogi",
        "german": "Reiterstellung zum Umsetzen, rechte Faust bleibt vorne",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "3.",
        "korean": "Chongul Sangdan Pakkatpalmok Yop Makki",
        "german": "Block nach außen mit der Außenseite des rechten Unterarms in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Chongul Chongkwansu Tulki",
        "german": "Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7a.",
        "korean": "Hugul Palmok Baegi",
        "german": "Ausreißende Befreiungsbewegung mit dem Unterarm in der umgedrehten L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7b.",
        "korean": "Chongul Sangdan Rikwon Yop Taerigi",
        "german": "Hoher Handrückenschlag mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Chongul Sangdan Rikwon Yop Taerigi",
        "german": "Hoher Handrückenschlag mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Chongul Sangdan Pakkatpalmok Yop Makki",
        "german": "Block nach außen mit der Außenseite des linken Unterarms in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Sogi",
        "german": "Reiterstellung zum Umsetzen, rechte Faust bleibt vorne",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "11.",
        "korean": "Chongul Sangdan Pakkatpalmok Yop Makki",
        "german": "Block nach außen mit der Außenseite des rechten Unterarms in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Sogi",
        "german": "Linken Fuß zur Vorbereitung in den Hinterfußstand heranziehen",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "13.",
        "korean": "Chongul Sangdan Pakkatpalmok Hechyo Makki",
        "german": "Hoher keilförmiger Block in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Sogi",
        "german": "Rechten Fuß zur Vorbereitung in den Hinterfußstand heranziehen",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "17.",
        "korean": "Chongul Sangdan Pakkatpalmok Hechyo Makki",
        "german": "Hoher keilförmiger Block in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Kima Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Moa Sogi",
        "german": "Linken Fuß zur Vorbereitung in die geschlossene Stellung heranziehen, auf derselben Höhe bleiben",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "24.",
        "korean": "Kima Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "won_hyo",
    "number": 4,
    "isSpecialForm": false,
    "name": "Won-Hyo",
    "movementCount": 28,
    "beltId": "7kup",
    "beltLabel": "Gelb-Grün (7. Kup)",
    "accentColor": "#00CD9C",
    "shortMeaning": "Mönch & Gelehrter (Buddhismus)",
    "description": "Die 4. Hyong hat 28 Bewegungen. Won-Hyo (Sol Sedang) verbreitete 686 n. Chr. den Buddhismus in Korea.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Moa Junbi Sogi „A“",
        "german": "Geschlossene Vorbereitungsstellung, die linke Hand umschließt die rechte Faust auf Kinnhöhe",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Hugul Ssang Palmok Makki",
        "german": "Zwillingsblock in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Hugul Sangdan Yopsudo Anuro Taerigi",
        "german": "Außenhandkantenschlag nach innen mit rechts in der L-Stellung, linke Faust auf der rechten Schulter",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Sogi",
        "german": "Linken Fuß zur Vorbereitung in den Hinterfußstand heranziehen, rechte Hand ausstrecken",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "3.",
        "korean": "Hugul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Hugul Ssang Palmok Makki",
        "german": "Zwillingsblock in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Hugul Sangdan Yopsudo Anuro Taerigi",
        "german": "Außenhandkantenschlag nach innen mit links in der L-Stellung, rechte Faust auf der linken Schulter",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Sogi",
        "german": "Rechten Fuß zur Vorbereitung in den Hinterfußstand heranziehen, linke Hand ausstrecken",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "6.",
        "korean": "Hugul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Moa Palmok Taebi Makki",
        "german": "Kampfstellung in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Chongul Chongkwansu Tulki",
        "german": "Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Hugul Ssang Palmok Makki",
        "german": "Zwillingsblock in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Hugul Sangdan Yopsudo Anuro Taerigi",
        "german": "Außenhandkantenschlag nach innen mit rechts in der L-Stellung, linke Faust auf der rechten Schulter",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Sogi",
        "german": "Linken Fuß zur Vorbereitung in den Hinterfußstand heranziehen, rechte Hand ausstrecken",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "15.",
        "korean": "Hugul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Hugul Ssang Palmok Makki",
        "german": "Zwillingsblock in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Hugul Sangdan Yopsudo Anuro Taerigi",
        "german": "Außenhandkantenschlag nach innen mit links in der L-Stellung, rechte Faust auf der linken Schulter",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Sogi",
        "german": "Rechten Fuß zur Vorbereitung in den Hinterfußstand heranziehen, linke Hand ausstrecken",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "18.",
        "korean": "Hugul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Moa Ssang Yukwon Yop Taerigi",
        "german": "Doppelter seitlicher Schlag mit beiden Seitenfäusten in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Chongul Hadan Anpalmok Anuro Makki",
        "german": "Tiefblock nach innen mit der Innenseite des rechten Unterarms in der Gangstellung, linke Faust an der rechten Schulter",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": true,
        "isIntermediate": true
      },
      {
        "stepLabel": "19.",
        "korean": "Chongul Palmok Tollimyo Makki",
        "german": "Kreisblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Chongul Hadan Anpalmok Anuro Makki",
        "german": "Tiefblock nach innen mit der Innenseite des linken Unterarms in der Gangstellung, rechte Faust an der linken Schulter",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": true,
        "isIntermediate": true
      },
      {
        "stepLabel": "22.",
        "korean": "Chongul Palmok Tollimyo Makki",
        "german": "Kreisblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Goburyo Sogi A",
        "german": "Das rechte Bein zur Vorbereitung des Seitkicks anheben",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Moa Junbi Sogi „A“",
        "german": "Geschlossene Vorbereitungsstellung, die linke Hand umschließt die rechte Faust auf Kinnhöhe",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "yul_gok",
    "number": 5,
    "isSpecialForm": false,
    "name": "Yul-Gok",
    "movementCount": 38,
    "beltId": "6kup",
    "beltLabel": "Grün (6. Kup)",
    "accentColor": "#35A868",
    "shortMeaning": "Gelehrter & Philosoph Yi I (38. Breitengrad)",
    "description": "Die 5. Hyong hat 38 Bewegungen. Yul-Gok (Yi I., genannt Konfuzius von Korea) war ein Gelehrter und Philosoph, der am 38. Breitengrad geboren ist.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Vorbereitung",
        "korean": "Kima Sogi",
        "german": "Die rechte Faust in der Reiterstellung vornehmen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "1.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Langsamer Fauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Fauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Fauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Sogi",
        "german": "In die Reiterstellung umsetzen, linke Faust vorne lassen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "4.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Langsamer Fauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Fauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Fauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Chongul Chungdan Anpalmok Yop Makki",
        "german": "Mittelblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Chongul Chungdan Anpalmok Yop Makki",
        "german": "Mittelblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Chongul Sangdan Yopsudo Makki",
        "german": "Block nach außen mit der rechten Außenhandkante in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Chongul Sangdan Yopsudo Makki",
        "german": "Block nach außen mit der linken Außenhandkante in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Chongul Sangdan Yopsudo Makki",
        "german": "Block nach außen mit der linken Außenhandkante in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Chongul Sangdan Yopsudo Makki",
        "german": "Block nach außen mit der rechten Außenhandkante in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Goburyo Sogi A",
        "german": "Das linke Bein zur Vorbereitung des Seitkicks anheben",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Chongul Palkup Pandae Ap Taerigi",
        "german": "Ellenbogenschlag mit rechts in die linke Hand in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Moa Palmok Taebi Makki",
        "german": "Kampfstellung in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Chongul Palkup Pandae Ap Taerigi",
        "german": "Ellenbogenschlag mit links in die rechte Hand in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Hugul Ssang Sudo Makki",
        "german": "Zwillingsblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Chongul Chongkwansu Tulki",
        "german": "Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "30.",
        "korean": "Hugul Ssang Sudo Makki",
        "german": "Zwillingsblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "31.",
        "korean": "Chongul Chongkwansu Tulki",
        "german": "Fingerstich mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "32.",
        "korean": "Chongul Sangdan Pakkatpalmok Yop Makki",
        "german": "Block nach außen mit der Außenseite des linken Unterarms in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "33.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "34.",
        "korean": "Chongul Sangdan Pakkatpalmok Yop Makki",
        "german": "Block nach außen mit der Außenseite des rechten Unterarms in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "35.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "36.",
        "korean": "Kyocha Sangdan Rikwon Yop Taerigi",
        "german": "Handrückenschlag mit links in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "37.",
        "korean": "Chongul Chungdan Tu-Palmok Yop Makki",
        "german": "Verstärkter Unterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Moa Sogi",
        "german": "Rechten Fuß in die geschlossene Stellung anziehen, Ausholen für den Block",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "38.",
        "korean": "Chongul Chungdan Tu-Palmok Yop Makki",
        "german": "Verstärkter Unterarmblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "chung_gun",
    "number": 6,
    "isSpecialForm": false,
    "name": "Chung-Gun",
    "movementCount": 32,
    "beltId": "5kup",
    "beltLabel": "Grün-Blau (5. Kup)",
    "accentColor": "#1CB0F6",
    "shortMeaning": "Freiheitskämpfer An Jung-Geun",
    "description": "Die 6. Hyong hat 32 Bewegungen. Chung-Gun (An Jung-Geun) war ein Freiheitskämpfer, der 1909 den japanischen Generalgouverneur Ito Hirobumi erschoss. Die 32 Bewegungen stehen für sein Alter bei der Hinrichtung.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Moa Junbi Sogi „B“",
        "german": "Geschlossene Vorbereitungsstellung, die linke Hand umschließt die rechte Faust auf Hüfthöhe",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Hugul Chungdan Yoksudo Pakkuro Makki",
        "german": "Mittelhoher Block nach außen mit der linken Innenhandkante in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Tu-Pandalson Makki",
        "german": "Block mit beiden Handflächen nach rechts im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "3.",
        "korean": "Dit-Bal Changkwon Ollyo Makki",
        "german": "Aufwärtsblock mit dem rechten Handballen im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Hugul Chungdan Yoksudo Makki",
        "german": "Mittelhoher Block mit der rechten Innenhandkante in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Tu-Pandalson Makki",
        "german": "Block mit beiden Handflächen nach links im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "6.",
        "korean": "Dit-Bal Changkwon Ollyo Makki",
        "german": "Aufwärtsblock mit dem linken Handballen im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Chongul Sangdan Palkup Ap Taerigi",
        "german": "Hoher Ellenbogenschlag nach vorne mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Chongul Palkup Ap Taerigi",
        "german": "Ellenbogenschlag nach vorne mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Mureup Chagi",
        "german": "Kniestoß mit links",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "11.",
        "korean": "Chongul Sangdan Ssang-Kwon Sewo Chirugi",
        "german": "Hoher senkrechter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Mureup Chagi",
        "german": "Kniestoß mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "12.",
        "korean": "Chongul Chungdan Ssang-Kwon Twijibo Chirugi",
        "german": "Mittelhoher umgedrehter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Chongul Sangdan Kyochajumok Chukyo Makki",
        "german": "Hoher Kreuzblock mit beiden Fäusten in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Hugul Sangdan Rikwon Yop Taerigi",
        "german": "Hoher Handrückenschlag mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Chongul Palmok Baegi",
        "german": "Befreiungsbewegung mit dem linken Unterarm in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Hugul Sangdan Rikwon Yop Taerigi",
        "german": "Hoher Handrückenschlag mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Chongul Palmok Baegi",
        "german": "Befreiungsbewegung mit dem rechten Unterarm in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Chongul Chungdan Tu-Palmok Yop Makki",
        "german": "Verstärkter Unterarmblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Sogi",
        "german": "Linken Fuß in den Hinterfußstand heranziehen, rechte Faust ausgestreckt",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "21.",
        "korean": "Hugul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Chongul Chungdan Tu-Palmok Yop Makki",
        "german": "Verstärkter Unterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Sogi",
        "german": "Rechten Fuß in den Hinterfußstand heranziehen, linke Faust ausgestreckt",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "24.",
        "korean": "Hugul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Chongul Ssang Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten in der Gangstellung (links oben, rechts unten)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Nachuo Ssang Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten in der vertieften Gangstellung (rechts oben, links unten)",
        "stance": "NACHUO",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "30.",
        "korean": "Moa Kiokja Chirugi",
        "german": "Winkelfauststoß in der geschlossenen Stellung (rechte Faust nach links, linker Ellenbogen nach hinten)",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "31.",
        "korean": "Hugul Mongdong Dollyo Makki",
        "german": "U-förmiger Block in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "32.",
        "korean": "Hugul Mongdong Dollyo Makki",
        "german": "U-förmiger Block in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Moa Junbi Sogi „B“",
        "german": "Geschlossene Vorbereitungsstellung, die linke Hand umschließt die rechte Faust auf Hüfthöhe",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "toi_gye",
    "number": 7,
    "isSpecialForm": false,
    "name": "Toi-Gye",
    "movementCount": 37,
    "beltId": "4kup",
    "beltLabel": "Blau (4. Kup)",
    "accentColor": "#2B6CB0",
    "shortMeaning": "Gelehrter Yi Hwang (Neo-Konfuzianismus)",
    "description": "Die 7. Hyong hat 37 Bewegungen. Toi-Gye (Yi Hwang) war ein bedeutender Gelehrter des 16. Jahrhunderts und Begründer des koreanischen Neo-Konfuzianismus.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Moa Junbi Sogi „B“",
        "german": "Geschlossene Vorbereitungsstellung, die linke Hand umschließt die rechte Faust auf Hüfthöhe",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Hugul Chungdan Anpalmok Yop Makki",
        "german": "Mittelblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Chongul Hadan Twijibo-Kwansu Tulki",
        "german": "Tiefer umgedrehter Fingerstich mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Moa Hadan Makki, Sangdan Pakkatpalmok Yop Makki",
        "german": "Tiefblock mit rechts und hoher Außenunterarmblock mit links in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Hugul Chungdan Anpalmok Yop Makki",
        "german": "Mittelblock mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Chongul Hadan Twijibo-Kwansu Tulki",
        "german": "Tiefer umgedrehter Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Moa Hadan Makki, Sangdan Pakkatpalmok Yop Makki",
        "german": "Tiefblock mit links und hoher Außenunterarmblock mit rechts in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Chongul Kyochajumok Nullo Makki",
        "german": "Kreuzblock nach unten mit beiden Fäusten in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Chongul Sangdan Ssang-Kwon Sewo Chirugi",
        "german": "Hoher senkrechter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Moa Ssang Palkup Chirugi",
        "german": "Doppelter Ellenbogenstoß zur Seite in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "W-förmiger Bergblock in der Ausgangsposition",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (links) in Richtung F",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Palmok San Makki",
        "german": "Bergblock in der Reiterstellung ansetzen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "14.",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "Bergblock in der Reiterstellung nach außen drehen (1/6)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (links) in Richtung F",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Palmok San Makki",
        "german": "Bergblock in der Reiterstellung ansetzen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "15.",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "Bergblock in der Reiterstellung nach außen drehen (2/6)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (rechts) in Richtung E",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Palmok San Makki",
        "german": "Bergblock in der Reiterstellung ansetzen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "16.",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "Bergblock in der Reiterstellung nach außen drehen (3/6)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (rechts) in Richtung E",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Palmok San Makki",
        "german": "Bergblock in der Reiterstellung ansetzen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "17.",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "Bergblock in der Reiterstellung nach außen drehen (4/6)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (links) in Richtung E",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Palmok San Makki",
        "german": "Bergblock in der Reiterstellung ansetzen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "18.",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "Bergblock in der Reiterstellung nach außen drehen (5/6)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (links) zurück Richtung Mitte",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Palmok San Makki",
        "german": "Bergblock in der Reiterstellung ansetzen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "Bergblock in der Reiterstellung, Unterarme zur Befreiung nach außen drehen (6/6)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "19.",
        "korean": "Hugul Hadan Tu-Palmok Makki",
        "german": "Verstärkter Tiefblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Chongul Mori Chapki",
        "german": "Kopf greifen in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Ollyo Mureup Chagi",
        "german": "Aufwärts-Kniestoß mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Chongul Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Chongul Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Hugul Sangdan Rikwon Twit Taerigi, Hadan Makki",
        "german": "Hoher Handrückenschlag nach hinten mit rechts und Tiefblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Twigi",
        "german": "Hoher Sprung nach vorne in Richtung C",
        "stance": "GOBURYO",
        "actionLabel": "Sprung",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "29.",
        "korean": "Kyocha Kyochajumok Nullo Makki",
        "german": "Tiefer Kreuzblock nach unten in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "30.",
        "korean": "Chongul Chungdan Tu-Palmok Yop Makki",
        "german": "Verstärkter Unterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "31.",
        "korean": "Hugul Hadan Sudo Taebi Makki",
        "german": "Tiefer Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "32.",
        "korean": "Chongul Palmok Tollimyo Makki",
        "german": "Kreisblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "33.",
        "korean": "Hugul Hadan Sudo Taebi Makki",
        "german": "Tiefer Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "34.",
        "korean": "Chongul Palmok Tollimyo Makki",
        "german": "Kreisblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "35.",
        "korean": "Chongul Palmok Tollimyo Makki",
        "german": "Kreisblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "36.",
        "korean": "Chongul Palmok Tollimyo Makki",
        "german": "Kreisblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "37.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Moa Junbi Sogi „B“",
        "german": "Geschlossene Vorbereitungsstellung, die linke Hand umschließt die rechte Faust auf Hüfthöhe",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "hwa_rang",
    "number": 8,
    "isSpecialForm": false,
    "name": "Hwa-Rang",
    "movementCount": 29,
    "beltId": "3kup",
    "beltLabel": "Blau-Rot (3. Kup)",
    "accentColor": "#CE82FF",
    "shortMeaning": "Hwa-Rang-Jugendgruppe (7. Jh.)",
    "description": "Die 8. Hyong hat 29 Bewegungen. Hwa-Rang bezieht sich auf die Hwa-Rang-Jugendgruppe, die im 7. Jahrhundert entstand und zur Vereinigung der drei Königreiche Koreas beitrug.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Moa Junbi Sogi „C“",
        "german": "Geschlossene Vorbereitungsstellung mit überlappenden Händen (links ist oben)",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Kima Chungdan Changkwon Miro Makki",
        "german": "Mittelhoher schiebender Handballenblock mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Hugul Ssang Palmok Makki",
        "german": "Zwillingsblock in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Hugul Twijibo Ollyo Chirugi",
        "german": "Umgedrehter Aufwärtsfauststoß mit links in der L-Stellung, rechte Faust auf der linken Schulter",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Hugul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Soojik Yopsudo Naeryo Taerigi",
        "german": "Abwärtsschlag mit der rechten Außenhandkante in der Vertikalstellung",
        "stance": "SOOJIK",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11a.",
        "korean": "Vorbereitung Yop Chagi",
        "german": "Rechte Faust mit der linken Hand greifen und Seitkick vorbereiten",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11b.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Hugul Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Chongul Chongkwansu Tulki",
        "german": "Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung zur Kick-Vorbereitung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "18.",
        "korean": "Dollyo Chagi",
        "german": "Rundkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19a.",
        "korean": "Dollyo Chagi",
        "german": "Rundkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19b.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Hugul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Hugul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Hugul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Chongul Kyochajumok Nullo Makki",
        "german": "Kreuzblock nach unten mit beiden Fäusten in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Hugul Ssang Yop-Palkup Chirugi",
        "german": "Doppelter seitlicher Ellenbogenstoß in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Moa Chungdan Anpalmok Makki, Hadan Palmok Makki",
        "german": "Mittelblock rechts und Tiefblock links in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Moa Chungdan Anpalmok Makki, Hadan Palmok Makki",
        "german": "Mittelblock links und Tiefblock rechts in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Moa Junbi Sogi „C“",
        "german": "Geschlossene Vorbereitungsstellung mit überlappenden Händen (links ist oben)",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "chung_mu",
    "number": 9,
    "isSpecialForm": false,
    "name": "Chung-Mu",
    "movementCount": 30,
    "beltId": "3kup",
    "beltLabel": "Blau-Rot (3. Kup)",
    "accentColor": "#FF4B4B",
    "shortMeaning": "Admiral Yi Sun-Sin (Schildkrötenschiff)",
    "description": "Die 9. Hyong hat 30 Bewegungen. Chung-Mu war der posthume Name des großen Admirals Yi Sun-Sin. Er erfand das erste gepanzerte Schlachtschiff (Geobukseon).",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Hugul Ssang Sudo Makki",
        "german": "Zwillingsblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Chongul Sangdan Yopsudo Anuro Taerigi, Sangdan Sudo Chukyo Makki",
        "german": "Hoher Außenhandkantenschlag nach innen mit rechts und Hochblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Chongul Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Goburyo A Junbi Sogi",
        "german": "Rechtes Bein zur Vorbereitung des Seitkicks anheben",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Ap-Ilbo",
        "german": "Ein Schritt vorwärts mit rechts zur Sprungvorbereitung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Ap Chagi",
        "german": "Schwungvoller Frontkick mit links als Absprung-Vorbereitung",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "9a.",
        "korean": "Twimyo Yop Chagi",
        "german": "Gesprungener Seitkick mit rechts im selben Sprung",
        "stance": "GOBURYO",
        "actionLabel": "Sprung-Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9b.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Landung im mittelhohen Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Hugul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Chongul Mori Chapki",
        "german": "Kopf greifen in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Ollyo Mureup Chagi",
        "german": "Aufwärts-Kniestoß mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Chongul Sangdan Yoksudo Taerigi",
        "german": "Hoher Innenhandkantenschlag mit rechts, linke Hand unter dem rechten Ellenbogen",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Dollyo Chagi",
        "german": "Rundkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Twit-Yop Chagi",
        "german": "Rückwärtiger Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Rückw. Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Dollyo Chagi",
        "german": "Rundkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Hugul Mongdong Dollyo Makki",
        "german": "U-förmiger Block in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19a.",
        "korean": "Twigi 360°",
        "german": "360°-Drehsprung in der Luft",
        "stance": "GOBURYO",
        "actionLabel": "360° Drehsprung",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19b.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Landung im Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "20.",
        "korean": "Chongul Hadan Twijibo-Kwansu Tulki",
        "german": "Tiefer umgedrehter Fingerstich mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Hugul Sangdan Rikwon Twit Taerigi, Hadan Makki",
        "german": "Hoher Handrückenschlag nach hinten mit rechts und Tiefblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Chongul Chongkwansu Tulki",
        "german": "Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Chongul Chungdan Tu-Palmok Yop Makki",
        "german": "Verstärkter Unterarmblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24a.",
        "korean": "Kima Chungdan Palmok Makki",
        "german": "Mittelhoher Unterarmblock mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24b.",
        "korean": "Hugul Sangdan Rikwon Yop Taerigi",
        "german": "Hoher Handrückenschlag mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "25.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Hugul Chungdan Kyochasudo Makki",
        "german": "Mittelhoher Kreuzblock mit Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Chongul Ssang Changkwon Ollyo Makki",
        "german": "Doppelter Aufwärtsblock mit den Handballen in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "30.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "gwang_gae",
    "number": 10,
    "isSpecialForm": false,
    "name": "Gwang-Gae",
    "movementCount": 39,
    "beltId": "2kup",
    "beltLabel": "Rot (2. Kup)",
    "accentColor": "#FF9600",
    "shortMeaning": "König Gwanggaeto von Goguryeo",
    "description": "Die 10. Hyong hat 39 Bewegungen. Gwang-Gae (Gwanggaeto) war der 19. König von Goguryeo, der das Territorium bis in die Mandschurei erweiterte.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Hanulson Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung mit der Himmelshand",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Moa Junbi Sogi „B“",
        "german": "Geschlossene Vorbereitungsstellung B",
        "stance": "MOA",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Sogi",
        "german": "Vorbereitung im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "2.",
        "korean": "Chongul Paro Twijibo Chirugi",
        "german": "Gleichseitiger umgedrehter Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Dit-Bal Sogi",
        "german": "Vorbereitung im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "3.",
        "korean": "Chongul Pandae Twijibo Chirugi",
        "german": "Seitenverkehrter umgedrehter Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Chongul Sangdan Yopsudo Makki",
        "german": "Hoher Außenhandkantenblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Hugul Hadan Sudo Taebi Makki",
        "german": "Tiefer Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Chongul Sangdan Yopsudo Makki",
        "german": "Hoher Außenhandkantenblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Hugul Hadan Sudo Taebi Makki",
        "german": "Tiefer Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Dit-Bal Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit Handkanten im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Dit-Bal Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit Handkanten im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Chongul Changkwon Ollyo Makki",
        "german": "Aufwärtsblock mit dem rechten Handballen in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Chongul Changkwon Ollyo Makki",
        "german": "Aufwärtsblock mit dem linken Handballen in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Chongul Hadan Ssang Pyongkwansu Tulki",
        "german": "Tiefer doppelter flacher Fingerstich in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "12.",
        "korean": "Moa Hadan Yopsudo Anuro Taerigi",
        "german": "Tiefer Außenhandkantenschlag nach innen mit rechts in die linke Handfläche",
        "stance": "MOA",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Moa Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "13.",
        "korean": "Chungdan Yop Chagi",
        "german": "Mittelhoher Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick mittel",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Sangdan Yop Chagi",
        "german": "Hoher Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick hoch",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Hugul Sangdan Sudo Anuro Taerigi",
        "german": "Hoher Handkantenschlag nach innen mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Moa Yukwon Naeryo Taerigi",
        "german": "Abwärtsschlag mit der linken Seitenfaust in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Moa Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "17.",
        "korean": "Chungdan Yop Chagi",
        "german": "Mittelhoher Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick mittel",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Sangdan Yop Chagi",
        "german": "Hoher Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick hoch",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Hugul Sangdan Sudo Anuro Taerigi",
        "german": "Hoher Handkantenschlag nach innen mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Moa Yukwon Naeryo Taerigi",
        "german": "Abwärtsschlag mit der rechten Seitenfaust in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Chongul Ssang Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten in der Gangstellung (links oben, rechts unten)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Chongul Ssang Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten in der Gangstellung (rechts oben, links unten)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Kima Sangdan Rikwon Yop Taerigi",
        "german": "Hoher Handrückenschlag mit rechts in der Reiterstellung (mit hohem Knie)",
        "stance": "KIMA",
        "actionLabel": "Hohes Knie",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Chongul Chungdan Tu-Palmok Yop Makki",
        "german": "Verstärkter Unterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Nachuo Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit rechts in der vertieften Gangstellung",
        "stance": "NACHUO",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Kima Sangdan Rikwon Yop Taerigi",
        "german": "Hoher Handrückenschlag mit links in der Reiterstellung (mit hohem Knie)",
        "stance": "KIMA",
        "actionLabel": "Hohes Knie",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Chongul Chungdan Tu-Palmok Yop Makki",
        "german": "Verstärkter Unterarmblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "30.",
        "korean": "Nachuo Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit links in der vertieften Gangstellung",
        "stance": "NACHUO",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Mureup Chagi",
        "german": "Kniestoß mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "31.",
        "korean": "Chongul Sangdan Ssang-Kwon Sewo Chirugi",
        "german": "Hoher senkrechter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Mureup Chagi",
        "german": "Kniestoß mit links",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "32.",
        "korean": "Chongul Ssang-Kwon Twijibo Chirugi",
        "german": "Umgedrehter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "33.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts, danach quer vor dem linken Fuß absetzen",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "34.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "35.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Mureup Chagi",
        "german": "Kniestoß mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "36.",
        "korean": "Chongul Ssang-Kwon Twijibo Chirugi",
        "german": "Umgedrehter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "37.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links, danach quer vor dem rechten Fuß absetzen",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "38.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "39.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Hanulson Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung mit der Himmelshand",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "po_eun",
    "number": 11,
    "isSpecialForm": false,
    "name": "Po-Eun",
    "movementCount": 36,
    "beltId": "1kup",
    "beltLabel": "Rot-Schwarz (1. Kup)",
    "accentColor": "#00CD9C",
    "shortMeaning": "Gelehrter Jeong Mong-Ju",
    "description": "Die 11. Hyong hat 36 Bewegungen. Po-Eun (Jeong Mong-Ju) war ein treuer Gelehrter der Goryeo-Dynastie und wird als Vater des koreanischen Neo-Konfuzianismus bezeichnet.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Hanulson Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung mit der Himmelshand",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Goburyo Ollyo Chirugi",
        "german": "Aufwärtsfauststoß mit links bei angehobenem rechten Knie (Vorbereitung Seitkick)",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Kima Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Kima Kiokja Chirugi",
        "german": "Winkelfauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Kima Chungdan Anpalmok Makki, Hadan Palmok Makki",
        "german": "Mittelblock rechts und Tiefblock links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Kima Chungdan Anpalmok Makki, Hadan Palmok Makki",
        "german": "Mittelblock links und Tiefblock rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Sogi",
        "german": "Ausholen in der Reiterstellung (rechter Arm über dem linken Arm)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "8.",
        "korean": "Kima Chungdan Anpalmok Hechyo Makki",
        "german": "Keilförmiger Mittelblock mit den Innenunterarmen in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Kima Twit-Palkup Chirugi",
        "german": "Ellenbogenstoß nach hinten mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Reiterstellung, linke Hand auf dem rechten Ellenbogen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Kima Twit-Palkup Chirugi",
        "german": "Ellenbogenstoß nach hinten mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Kima Supyong Chirugi",
        "german": "Horizontaler Doppelfauststoß nach rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Kyocha Hadan Palmok Ap Makki",
        "german": "Tiefer Unterarmblock nach vorne mit rechts in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Hugul Mongdong Dollyo Makki",
        "german": "U-förmiger Block in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Moa Ssang Palkup Yop Chirugi",
        "german": "Doppelter seitlicher Ellenbogenstoß in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Pakkuro Chagi",
        "german": "Kick mit der Fußaußenseite (links)",
        "stance": "GOBURYO",
        "actionLabel": "Außen-Halbmondkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "16.",
        "korean": "Kima Sangdan Yop Pakkatpalmok Makki, Hadan Makki",
        "german": "Hoher seitlicher Außenunterarmblock rechts und Tiefblock links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Kyocha Hadan Anuro Yukwon Taerigi",
        "german": "Tiefer Seitenfaustschlag nach innen mit links in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Kima Hadan Yoksudo Taebi Makki",
        "german": "Tiefer Innenhandkanten-Schutzblock nach links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Goburyo Ollyo Chirugi",
        "german": "Aufwärtsfauststoß mit rechts bei angehobenem linken Knie (Vorbereitung Seitkick)",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Kima Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Kima Kiokja Chirugi",
        "german": "Winkelfauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Kima Chungdan Anpalmok Makki, Hadan Palmok Makki",
        "german": "Mittelblock links und Tiefblock rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Kima Chungdan Anpalmok Makki, Hadan Palmok Makki",
        "german": "Mittelblock rechts und Tiefblock links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Sogi",
        "german": "Ausholen in der Reiterstellung (linker Arm über dem rechten Arm)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "26.",
        "korean": "Kima Chungdan Anpalmok Hechyo Makki",
        "german": "Keilförmiger Mittelblock mit den Innenunterarmen in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Kima Twit-Palkup Chirugi",
        "german": "Ellenbogenstoß nach hinten mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Reiterstellung, rechte Hand auf dem linken Ellenbogen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Kima Twit-Palkup Chirugi",
        "german": "Ellenbogenstoß nach hinten mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "30.",
        "korean": "Kima Supyong Chirugi",
        "german": "Horizontaler Doppelfauststoß nach links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "31.",
        "korean": "Kyocha Hadan Palmok Ap Makki",
        "german": "Tiefer Unterarmblock nach vorne mit links in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "32.",
        "korean": "Hugul Mongdong Dollyo Makki",
        "german": "U-förmiger Block in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "33.",
        "korean": "Moa Ssang Palkup Yop Chirugi",
        "german": "Doppelter seitlicher Ellenbogenstoß in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Pakkuro Chagi",
        "german": "Kick mit der Fußaußenseite (rechts)",
        "stance": "GOBURYO",
        "actionLabel": "Außen-Halbmondkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "34.",
        "korean": "Kima Sangdan Yop Pakkatpalmok Makki, Hadan Makki",
        "german": "Hoher seitlicher Außenunterarmblock links und Tiefblock rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "35.",
        "korean": "Kyocha Hadan Anuro Yukwon Taerigi",
        "german": "Tiefer Seitenfaustschlag nach innen mit rechts in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "36.",
        "korean": "Kima Hadan Yoksudo Taebi Makki",
        "german": "Tiefer Innenhandkanten-Schutzblock nach rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Hanulson Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung mit der Himmelshand",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "gae_baek",
    "number": 12,
    "isSpecialForm": false,
    "name": "Gae-Baek",
    "movementCount": 44,
    "beltId": "1kup",
    "beltLabel": "Rot-Schwarz (1. Kup)",
    "accentColor": "#FF86D0",
    "shortMeaning": "General Gyebaek (Baekje-Reich)",
    "description": "Die 12. Hyong hat 44 Bewegungen. Gae-Baek (Gyebaek) war ein berühmter General des Baekje-Reiches (660 n. Chr.), bekannt für seinen strengen Militärgeist.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Hugul Chungdan Kyochasudo Makki",
        "german": "Mittelhoher Kreuzblock mit Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Pituro Chagi",
        "german": "Twist-Kick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Twist-Kick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Chongul Chungdan Tu-Pandalson Makki",
        "german": "Mittelhoher Block mit beiden Handflächen nach rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Goburyo A Sogi",
        "german": "Linken Fuß zur Vorbereitung hochziehen",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Kima Changkwon Duro Makki",
        "german": "Hebender Handballenblock mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Kima Sangdan Rikwon Ap Taerigi",
        "german": "Hoher Handrückenschlag nach vorne in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Chongul Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Chongul Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Kima Kutcha Makki",
        "german": "9-förmiger Block in der Reiterstellung (rechter Arm gestreckt)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Chongul Hadan Yopsudo Makki",
        "german": "Tiefer Außenhandkantenblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Dollyo Chagi",
        "german": "Rundkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Twimyo Yop Chagi",
        "german": "Gesprungener Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Sprung-Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Chongul Sangdan Ssang-Kwon Sewo Chirugi",
        "german": "Hoher senkrechter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Chongul Chungdan Tu-Pandalson Makki",
        "german": "Mittelhoher Block mit beiden Handflächen nach links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Chongul Pandae Twijibo Chirugi",
        "german": "Seitenverkehrter umgedrehter Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Chongul Palkup Pandae Ap Taerigi",
        "german": "Ellenbogenschlag nach vorne mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Kyocha Chungdan Tu-Palmok Yop Makki",
        "german": "Verstärkter Unterarmblock mit rechts in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Kima Changkwon Duro Makki",
        "german": "Hebender Handballenblock mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "30.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "31.",
        "korean": "Kima Sangdan Rikwon Ap Taerigi",
        "german": "Hoher Handrückenschlag nach vorne mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "32.",
        "korean": "Goburyo Sangdan Yoksudo Taerigi",
        "german": "Hoher Innenhandkantenschlag mit rechts im Einbeinstand",
        "stance": "GOBURYO",
        "actionLabel": "Bein anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "33.",
        "korean": "Twimyo Dollyo Chagi",
        "german": "Gesprungener Rundkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Sprung-Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "34.",
        "korean": "Chongul Sangdan Ssang-Kwon Sewo Chirugi",
        "german": "Hoher senkrechter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "35.",
        "korean": "Hugul Chungdan Chungjikwon Chirugi",
        "german": "Mittelhoher Mittelknöchelfauststoß mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "36.",
        "korean": "Kima Kutcha Makki",
        "german": "9-förmiger Block in der Reiterstellung (linker Arm gestreckt)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "37.",
        "korean": "Kima Hadan Yoksudo Taebi Makki",
        "german": "Tiefer Innenhandkanten-Schutzblock nach links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "38.",
        "korean": "Kima Hadan Sudo Taebi Makki",
        "german": "Tiefer Außenhandkanten-Schutzblock nach rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "39.",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "Bergblock in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (links)",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima San Makki",
        "german": "Bergblock in der Reiterstellung ansetzen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "40.",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "Bergblock in der Reiterstellung nach außen drehen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (links)",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima San Makki",
        "german": "Bergblock in der Reiterstellung ansetzen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "Bergblock in der Reiterstellung, Unterarme zur Befreiung nach außen drehen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "41.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "42.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "43.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "44.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Narani Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung, Fäuste vor den Gurt",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "yoo_sin",
    "number": 13,
    "isSpecialForm": false,
    "name": "Yoo-Sin",
    "movementCount": 68,
    "beltId": "1dan",
    "beltLabel": "Schwarz (1. Dan)",
    "accentColor": "#58CC02",
    "shortMeaning": "General Kim Yu-Sin (Vereinigung Koreas)",
    "description": "Die 13. Hyong hat 68 Bewegungen. Yoo-Sin (Kim Yu-Sin) war ein General der Silla-Dynastie, der die drei Königreiche Koreas vereinigte.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Musa Junbi Sogi „B“",
        "german": "Vorbereitungsstellung im Kriegerstand: linke Faust an der rechten Hüfte, rechte Handfläche an der linken Faust",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Kima Yop-Palkup Ollyo Baegi",
        "german": "Befreiungsbewegung mit dem seitlichen Ellenbogen nach oben in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Kima Kiokja Chirugi",
        "german": "Winkelfauststoß in der Reiterstellung (linke Faust, rechter Ellenbogen)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Kima Kiokja Chirugi",
        "german": "Winkelfauststoß in der Reiterstellung (rechte Faust, linker Ellenbogen)",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Kima Sangdan Yopsudo Makki",
        "german": "Hoher Außenhandkantenblock mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Kima Sangdan Yopsudo Makki",
        "german": "Hoher Außenhandkantenblock mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Chongul Sangdan Pakkatpalmok Makki",
        "german": "Hoher Außenunterarmblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Chongul Chungdan Anpalmok Makki",
        "german": "Mittelhoher Innenunterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Kima Changkwon Duro Makki",
        "german": "Hebender Handballenblock mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Chongul Sangdan Pakkatpalmok Makki",
        "german": "Hoher Außenunterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Chongul Chungdan Anpalmok Makki",
        "german": "Mittelhoher Innenunterarmblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Kima Changkwon Duro Makki",
        "german": "Hebender Handballenblock mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Chongul Sangdan Yopsudo Makki",
        "german": "Hoher Außenhandkantenblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Chongul Sangdan Yopsudo Makki",
        "german": "Hoher Außenhandkantenblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Chongul Kyochajumok Nullo Makki",
        "german": "Kreuzblock nach unten in der Gangstellung (rechts oben)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Chongul Kyochasudo Chukyo Makki",
        "german": "Hoher Kreuzblock mit Handkanten in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Chongul Sogi",
        "german": "Hände hochschmeißen und Auffangbewegung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Chongul Rikwon Ap Taerigi",
        "german": "Handrückenschlag mit rechts in die linke Hand",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "22.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Chongul Kyochajumok Nullo Makki",
        "german": "Kreuzblock nach unten in der Gangstellung (links oben)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Chongul Kyochasudo Chukyo Makki",
        "german": "Hoher Kreuzblock mit Handkanten in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Chongul Sogi",
        "german": "Hände hochschmeißen und Auffangbewegung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Chongul Rikwon Ap Taerigi",
        "german": "Handrückenschlag mit links in die rechte Hand",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "27.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "30.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung (1/4)",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "31.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung (2/4)",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "32.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung (3/4)",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "33.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung (4/4)",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "34.",
        "korean": "Chongul Chungdan Tu-Palmok Makki",
        "german": "Verstärkter Unterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "35.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "36.",
        "korean": "Chongul Chungdan Tu-Palmok Makki",
        "german": "Verstärkter Unterarmblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "37.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "38.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "39.",
        "korean": "Hugul Chungdan Yoksudo Pakkuro Makki",
        "german": "Mittelhoher Innenhandkantenblock nach außen mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "40.",
        "korean": "Moa C Junbi Sogi",
        "german": "Geschlossene Vorbereitungsstellung C",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Mureup Chagi",
        "german": "Kniestoß mit rechts diagonal Richtung NE",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "41.",
        "korean": "Chongul Ssang-Kwon Twijibo Chirugi",
        "german": "Umgedrehter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Mureup Chagi",
        "german": "Kniestoß mit links diagonal Richtung NW",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "42.",
        "korean": "Chongul Ssang-Kwon Twijibo Chirugi",
        "german": "Umgedrehter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "43.",
        "korean": "Hugul Chungdan Anpalmok Makki",
        "german": "Mittelhoher Innenunterarmblock mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "44.",
        "korean": "Hugul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "45.",
        "korean": "Moa Kiokja Chirugi",
        "german": "Winkelfauststoß (rechts nach links, linker Ellenbogen nach hinten)",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "46.",
        "korean": "Hugul Chungdan Anpalmok Makki",
        "german": "Mittelhoher Innenunterarmblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "47.",
        "korean": "Hugul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "48.",
        "korean": "Moa Kiokja Chirugi",
        "german": "Winkelfauststoß (links nach rechts, rechter Ellenbogen nach hinten)",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "49.",
        "korean": "Hugul Tigutcha Chirugi",
        "german": "U-förmiger Doppelfauststoß in der L-Stellung (1/2)",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "50.",
        "korean": "Hugul Tigutcha Chirugi",
        "german": "U-förmiger Doppelfauststoß in der L-Stellung (2/2)",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Oebal Sogi",
        "german": "Einbeinstand am Knie",
        "stance": "OEBAL",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "51.",
        "korean": "Kima Sangdan Rikwon Ap Taerigi",
        "german": "Hoher Handrückenschlag nach vorne mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Doro Chagi",
        "german": "Rechten Fußballen zum linken Knie anziehen",
        "stance": "OEBAL",
        "actionLabel": "Kick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "52.",
        "korean": "Hugul Sangdan Pakkatpalmok Makki",
        "german": "Hoher Außenunterarmblock mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Doro Chagi",
        "german": "Linken Fußballen zum rechten Knie anziehen",
        "stance": "OEBAL",
        "actionLabel": "Kick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "53.",
        "korean": "Hugul Sangdan Palmok Makki",
        "german": "Hoher Unterarmblock mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "54.",
        "korean": "Kima Sondung Taerigi",
        "german": "Handrückenschlag mit rechts in der L-/Reiterstellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "55.",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (links)",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "56.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "57.",
        "korean": "Hugul Sondung Taerigi",
        "german": "Handrückenschlag mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "58.",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (rechts)",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "59.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Sogi",
        "german": "Vorbereitung für den 9-förmigen Block in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "60.",
        "korean": "Kima Kutcha Makki",
        "german": "9-förmiger Block mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "61.",
        "korean": "Kima Kutcha Makki",
        "german": "9-förmiger Block mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Sogi",
        "german": "Umsetzen in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "62.",
        "korean": "Kima Kutcha Makki",
        "german": "9-förmiger Block mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "63.",
        "korean": "Kima Kutcha Makki",
        "german": "9-förmiger Block mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "64.",
        "korean": "Soojik Yukwon Naeryo Taerigi",
        "german": "Abwärtsschlag mit der rechten Seitenfaust in der Vertikalstellung",
        "stance": "SOOJIK",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "65.",
        "korean": "Chongul Sangdan Ssang-Kwon Sewo Chirugi",
        "german": "Hoher senkrechter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "66.",
        "korean": "Chongul Sangdan Ssang-Kwon Sewo Chirugi",
        "german": "Hoher senkrechter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "67.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "68.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Musa Junbi Sogi „B“",
        "german": "Vorbereitungsstellung im Kriegerstand",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "chung_jang",
    "number": 14,
    "isSpecialForm": false,
    "name": "Chung-Jang",
    "movementCount": 52,
    "beltId": "1dan",
    "beltLabel": "Schwarz (1. Dan)",
    "accentColor": "#1CB0F6",
    "shortMeaning": "General Kim Deok-Ryeong (Joseon)",
    "description": "Die 14. Hyong hat 52 Bewegungen. Chung-Jang (Kim Deok-Ryeong) war ein General der Joseon-Dynastie im 14. Jahrhundert.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Moa Junbi Sogi „A“",
        "german": "Geschlossene Vorbereitungsstellung, die linke Hand umschließt die rechte Faust auf Kinnhöhe",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Goburyo Sogi",
        "german": "Ausholen im Einbeinstand",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "1.",
        "korean": "Kima Chungdan Anpalmok Makki, Hadan Palmok Makki",
        "german": "Mittelblock rechts und Tiefblock links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Kima Chungdan Anpalmok Makki, Hadan Palmok Makki",
        "german": "Mittelblock links und Tiefblock rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Moa Kiokja Chirugi",
        "german": "Winkelfauststoß in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Chongul Sangdan I-Ji-Kwansu Tulki",
        "german": "Hoher Zweifingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Chongul Sangdan I-Ji-Kwansu Tulki",
        "german": "Hoher Zweifingerstich mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Chongul Sangdan Rikwon Ap Taerigi",
        "german": "Hoher Handrückenschlag nach vorne mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Nachuo Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit rechts in der vertieften Gangstellung",
        "stance": "NACHUO",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Mureup Sogi",
        "german": "Schlag mit beiden Handflächen auf den Boden im Kniestand",
        "stance": "MUREUP",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "12.",
        "korean": "Mureup Tollyo Chagi",
        "german": "Rundkick mit rechts aus dem Kniestand",
        "stance": "GOBURYO",
        "actionLabel": "Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Mureup Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts im Kniestand",
        "stance": "MUREUP",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Hugul Ssang Yop-Palkup Chirugi",
        "german": "Doppelter seitlicher Ellenbogenstoß in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Hugul Changkwon Duro Makki",
        "german": "Hebender Handballenblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Hugul Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Chongul Kyochajumok Nullo Makki",
        "german": "Kreuzblock nach unten in der Gangstellung (rechts oben)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Chongul Sogi",
        "german": "Hände fassen zur Kniestoß-Vorbereitung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "19.",
        "korean": "Mureup Chagi",
        "german": "Kniestoß mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Hugul Ssang Yop-Palkup Chirugi",
        "german": "Doppelter seitlicher Ellenbogenstoß in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Dit-Bal Tu-Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Chongul Sangdan Palmok Makki",
        "german": "Hoher Unterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Chongul Rikwon Taerigi",
        "german": "Handrückenschlag mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Chongul Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit links",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "26.",
        "korean": "Chongul Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit rechts unter der linken Hand",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Chongul Twit-Palkup Chirugi",
        "german": "Ellenbogenstoß nach hinten mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Hugul Rikwon Taerigi",
        "german": "Handrückenschlag mit links bei gleichzeitigem linken Kniestoß",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "30.",
        "korean": "Hugul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in die linke Handfläche",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "31.",
        "korean": "Hugul Rikwon Taerigi",
        "german": "Handrückenschlag mit rechts bei gleichzeitigem rechten Kniestoß",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "32.",
        "korean": "Hugul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in die rechte Handfläche",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "33.",
        "korean": "Hugul Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "34.",
        "korean": "Chongul Chungdan Palkup Ap Taerigi",
        "german": "Ellenbogenschlag mit rechts in die linke Handfläche in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "35.",
        "korean": "Hugul Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "36.",
        "korean": "Chongul Chungdan Palkup Ap Taerigi",
        "german": "Ellenbogenschlag mit links in die rechte Handfläche in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "37.",
        "korean": "Hugul Hadan Yoksudo Taebi Makki",
        "german": "Tiefer Innenhandkanten-Schutzblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "38.",
        "korean": "Chongul Kutcha Makki",
        "german": "9-förmiger Block in der Gangstellung (rechter Arm gestreckt)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "39.",
        "korean": "Hugul Hadan Yoksudo Taebi Makki",
        "german": "Tiefer Innenhandkanten-Schutzblock mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "40.",
        "korean": "Chongul Kutcha Makki",
        "german": "9-förmiger Block in der Gangstellung (linker Arm gestreckt)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "41.",
        "korean": "Chongul Ssang Yopsudo Taerigi",
        "german": "Doppelter Außenhandkantenschlag in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "42.",
        "korean": "Chongul Sangdan Pandalson Taerigi",
        "german": "Hoher Halbmondhand-Schlag mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "43.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "44.",
        "korean": "Chongul Sangdan Pandalson Taerigi",
        "german": "Hoher Halbmondhand-Schlag mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "45.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "46.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "47.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Narani Hadan Ssang-Kwon Pandal Chirugi",
        "german": "Tiefer doppelter Bogenfauststoß in der Parallelstellung",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "48.",
        "korean": "Narani Sangdan Ssang-Kwon Pandal Chirugi",
        "german": "Hoher doppelter Bogenfauststoß in der Parallelstellung",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "49.",
        "korean": "Chongul Hadan Yopsudo Makki",
        "german": "Tiefer Außenhandkantenblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "50.",
        "korean": "Chongul Chungdan Changkwon Chirugi",
        "german": "Mittelhoher Handballenstoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "51.",
        "korean": "Chongul Hadan Yopsudo Makki",
        "german": "Tiefer Außenhandkantenblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "52.",
        "korean": "Chongul Chungdan Changkwon Chirugi",
        "german": "Mittelhoher Handballenstoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Moa Junbi Sogi „A“",
        "german": "Geschlossene Vorbereitungsstellung, die linke Hand umschließt die rechte Faust auf Kinnhöhe",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "ul_ji",
    "number": 15,
    "isSpecialForm": false,
    "name": "Ul-Ji",
    "movementCount": 42,
    "beltId": "2dan",
    "beltLabel": "Schwarz (2. Dan)",
    "accentColor": "#CE82FF",
    "shortMeaning": "General Eulji Mundeok (612 n. Chr.)",
    "description": "Die 15. Hyong hat 42 Bewegungen. Ul-Ji (Eulji Mundeok) war ein General der Goguryeo-Dynastie, der 612 n. Chr. eine große Sui-Invasion abwehrte.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Ul-Ji Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung mit gekreuzten Unterarmen vor der Brust, Hände offen",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Chongul Ssang Yukwon Yop Taerigi",
        "german": "Doppelter seitlicher Seitenfaustschlag in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Chongul Kyochajumok Nullo Makki",
        "german": "Kreuzblock nach unten in der Gangstellung (rechts oben)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Chongul Kyochasudo Chukyo Makki",
        "german": "Hoher Kreuzblock mit Handkanten in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Chongul Sangdan Yopsudo Anuro Taerigi",
        "german": "Hoher Außenhandkantenschlag nach innen mit rechts, linke Handfläche auf der rechten Ellenbeuge",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Kima Sangdan Rikwon Yop Taerigi",
        "german": "Hoher Handrückenschlag mit links in der Reiterstellung (mit hohem Knie)",
        "stance": "KIMA",
        "actionLabel": "Hohes Knie",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (rechts)",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Kima Palkup Pandae Ap Taerigi",
        "german": "Ellenbogenschlag nach vorne mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Kima Twit-Palkup Chirugi",
        "german": "Ellenbogenstoß nach hinten mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Kima Sangdan Yop Pakkatpalmok Makki, Hadan Makki",
        "german": "Hoher Außenunterarmblock rechts und Tiefblock links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Moa Ssang Palkup Yop Chirugi",
        "german": "Doppelter seitlicher Ellenbogenstoß in der geschlossenen Stellung",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Doro Chagi",
        "german": "Rechtes Bein nach innen anheben",
        "stance": "OEBAL",
        "actionLabel": "Nach innen heben",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "11.",
        "korean": "Twimyo Doro Chagi",
        "german": "Linkes Bein im Wechselsprung nach innen anheben",
        "stance": "GOBURYO",
        "actionLabel": "Sprung nach innen",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Kyocha Ssang Palkup Yop Tulki",
        "german": "Doppelter seitlicher Ellenbogenstoß in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Kima Supyong Chirugi",
        "german": "Horizontaler Doppelfauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Kima Sangdan Yopsudo Anuro Taerigi, Sangdan Sudo Chukyo Makki",
        "german": "Außenhandkantenschlag rechts und Hochblock links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Hugul Ssang Sudo Makki",
        "german": "Zwillingsblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Twimyo Dolra Yop Chagi",
        "german": "Gesprungener Dreh-Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Sprung-Dreh-Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Chongul Chungdan Tu-Palmok Yop Makki",
        "german": "Verstärkter Unterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Moa B Junbi Sogi",
        "german": "Geschlossene Vorbereitungsstellung B",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Kyocha Sangdan Rikwon Ap Taerigi",
        "german": "Hoher Handrückenschlag nach vorne mit rechts in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Chongul Chongkwansu Tulki",
        "german": "Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Palmok Baegi",
        "german": "Unterarm-Befreiungsbewegung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "25.",
        "korean": "Kima Sangdan Rikwon Yop Taerigi",
        "german": "Hoher Handrückenschlag mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Chongul Hadan Ssang Palmok Yop Makki",
        "german": "Tiefer seitlicher Doppel-Unterarmblock in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Twimyo Ap Chagi",
        "german": "Gesprungener Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Sprung-Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Hugul Chungdan Kyochasudo Makki",
        "german": "Mittelhoher Kreuzblock mit Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Hugul Kyochajumok Nullo Makki",
        "german": "Kreuzblock nach unten mit beiden Fäusten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Chungdan Anpalmok Hechyo Makki",
        "german": "Keilförmiger Innenunterarmblock in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "30.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "31.",
        "korean": "Chongul Sangdan Ssang-Kwon Sewo Chirugi",
        "german": "Hoher senkrechter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "32.",
        "korean": "Hugul Chungdan Changkwon Chirugi, Chungdan Yopsudo Makki",
        "german": "Mittelhoher Handballenstoß links und Außenhandkantenblock rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "33.",
        "korean": "Hugul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "34.",
        "korean": "Kyocha Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "35.",
        "korean": "Tollyo Chagi",
        "german": "Rundkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "36.",
        "korean": "Twit-Yop Chagi",
        "german": "Rückwärtiger Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Rückw. Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "37.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "38.",
        "korean": "Hugul Changkwon Ollyo Makki",
        "german": "Aufwärtsblock mit dem rechten Handballen in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "39.",
        "korean": "Chongul Palmok Tollimyo Makki",
        "german": "Kreisblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "40.",
        "korean": "Chongul Palmok Tollimyo Makki",
        "german": "Kreisblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "41.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "42.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Ul-Ji Junbi Sogi",
        "german": "Schulterbreite Vorbereitungsstellung mit gekreuzten Unterarmen vor der Brust",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "sam_il",
    "number": 16,
    "isSpecialForm": false,
    "name": "Sam-Il",
    "movementCount": 33,
    "beltId": "2dan",
    "beltLabel": "Schwarz (2. Dan)",
    "accentColor": "#FF9600",
    "shortMeaning": "Unabhängigkeitstag (1. März 1919)",
    "description": "Die 16. Hyong hat 33 Bewegungen. Sam-Il bezieht sich auf den historischen Unabhängigkeitstag am 1. März 1919 in Korea. Die 33 Bewegungen stehen für die 33 Patrioten.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Moa Junbi Sogi „C“",
        "german": "Geschlossene Vorbereitungsstellung mit überlappenden Händen",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Chongul Chungdan Tu-Palmok Yop Makki",
        "german": "Verstärkter Unterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Chongul Sangdan Yopsudo Makki",
        "german": "Hoher Außenhandkantenblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Kima Chungdan Anpalmok Hechyo Makki",
        "german": "Keilförmiger Innenunterarmblock in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Chongul Hadan Twijibo-Kwansu Tulki",
        "german": "Tiefer umgedrehter Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Hugul Sangdan Anpalmok Yop Makki, Hadan Pakkatpalmok Makki",
        "german": "Hoher Innenunterarmblock links und tiefer Außenunterarmblock rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Kima Chungdan Anpalmok Hechyo Makki",
        "german": "Keilförmiger Innenunterarmblock in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Hugul Hadan Ssang-Kwon Chirugi",
        "german": "Tiefer Doppelfauststoß in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Chongul Chungdan Tu-Pandalson Makki",
        "german": "Mittelhoher Block mit beiden Handflächen in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Hugul Hadan Ssang-Kwon Chirugi",
        "german": "Tiefer Doppelfauststoß in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Hugul Sangdan Yoksudo Taebi Makki",
        "german": "Hoher Innenhandkanten-Schutzblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Hugul Mongdong Dollyo Makki",
        "german": "U-förmiger Block in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Goro Chagi",
        "german": "Fegender Kick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Fegender Kick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Mongdong Dollyo Makki",
        "german": "U-förmiger Block in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "17.",
        "korean": "Twigi 360°, Hugul Chungdan Sudo Taebi Makki",
        "german": "360°-Drehsprung mit Landung im Handkanten-Schutzblock in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": "360° Drehsprung",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Chongul Palkup Ap Taerigi",
        "german": "Ellenbogenschlag nach vorne mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Kima Twit-Palkup Chirugi",
        "german": "Ellenbogenstoß nach hinten mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Chongul Kyochajumok Nullo Makki",
        "german": "Kreuzblock nach unten mit beiden Fäusten in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "Bergblock in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Anuro Chagi",
        "german": "Kick mit der Fußinnenseite (links)",
        "stance": "GOBURYO",
        "actionLabel": "Innen-Halbmondkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Palmok San Makki",
        "german": "Bergblock in der Reiterstellung ansetzen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Kima Pakkatpalmok San Makki",
        "german": "Bergblock in der Reiterstellung, Unterarme zur Befreiung nach außen drehen",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Yop Chagi",
        "german": "Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "24.",
        "korean": "Hugul Hadan Sudo Taebi Makki",
        "german": "Tiefer Schutzblock mit beiden Handkanten (rechts) in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Dit-Bal Changkwon Ollyo Makki",
        "german": "Aufwärtsblock mit dem linken Handballen im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Twitbal Tu-Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Chongul Ssang-Kwon Twijibo Chirugi",
        "german": "Umgedrehter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Hugul Hadan Palmok Makki",
        "german": "Tiefblock mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Hugul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links, rechte Faust auf der linken Schulter",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "30.",
        "korean": "Chongul Chungdan Palmok Makki",
        "german": "Mittelhoher Unterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "31.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "32.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Mureup Chagi",
        "german": "Kniestoß mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Kniestoß",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "33.",
        "korean": "Chongul Sangdan Ssang-Kwon Sewo Chirugi",
        "german": "Hoher senkrechter Doppelfauststoß in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Moa Junbi Sogi „C“",
        "german": "Geschlossene Vorbereitungsstellung mit überlappenden Händen",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "ko_dang",
    "number": 17,
    "isSpecialForm": false,
    "name": "Ko-Dang",
    "movementCount": 39,
    "beltId": "3dan",
    "beltLabel": "Schwarz (3. Dan)",
    "accentColor": "#FF4B4B",
    "shortMeaning": "Patriot Cho Man-Sik („Gandhi Koreas“)",
    "description": "Die 17. Hyong hat 39 Bewegungen. Ko-Dang (Cho Man-Sik) war ein koreanischer Nationalist und Unabhängigkeitskämpfer, bekannt als „Gandhi Koreas“.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Moa Junbi Sogi „C“",
        "german": "Geschlossene Vorbereitungsstellung mit überlappenden Händen",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Kima Chungdan Changkwon Miro Makki",
        "german": "Schiebender Handballenblock mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Hugul Chungdan Anpalmok Makki, Hadan Palmok Makki",
        "german": "Mittelblock links und Tiefblock rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Kima Chungdan Changkwon Miro Makki",
        "german": "Schiebender Handballenblock mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Hugul Chungdan Anpalmok Makki, Hadan Palmok Makki",
        "german": "Mittelblock rechts und Tiefblock links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Goburyo B Hadan Ssang Palmok Yop Makki",
        "german": "Tiefer seitlicher Doppel-Unterarmblock im Einbeinstand B",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Twit-Yop Chagi",
        "german": "Rückwärtiger Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Rückw. Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Hugul Sangdan Yopsudo Makki",
        "german": "Hoher Außenhandkantenblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Goburyo B Hadan Ssang Palmok Yop Makki",
        "german": "Tiefer seitlicher Doppel-Unterarmblock im Einbeinstand B",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Twit-Yop Chagi",
        "german": "Rückwärtiger Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Rückw. Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Hugul Sangdan Yopsudo Makki",
        "german": "Hoher Außenhandkantenblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Hugul Palkup Naeryo Chirugi",
        "german": "Abwärts-Ellenbogenstoß mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Hugul Palkup Naeryo Chirugi",
        "german": "Abwärts-Ellenbogenstoß mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Chongul Ssang Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten (links oben, rechts unten)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Chongul Ssang Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten (rechts oben, links unten)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "19.",
        "korean": "Hugul Palmok Naeryo Makki",
        "german": "Abwärts-Unterarmblock mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "20.",
        "korean": "Hugul Palmok Naeryo Makki",
        "german": "Abwärts-Unterarmblock mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Dit-Bal Changkwon Ollyo Makki",
        "german": "Aufwärtsblock mit dem linken Handballen im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Dit-Bal Changkwon Ollyo Makki",
        "german": "Aufwärtsblock mit dem rechten Handballen im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Dit-Bal Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Handkanten-Schutzblock im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "24.",
        "korean": "Chongul Yopsudo San Makki",
        "german": "Bergblock mit beiden Außenhandkanten in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Chongul Sangdan Ssang Yopsudo Anuro Taerigi",
        "german": "Hoher doppelter Außenhandkantenschlag nach innen",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "25.",
        "korean": "Chongul Sudo Chukyo Makki",
        "german": "Hochblock mit der linken Handkante in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Hugul Hadan Sudo Taebi Makki",
        "german": "Tiefer Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Nachuo Nullo Chirugi",
        "german": "Abwärtsfauststoß mit rechts in der vertieften Gangstellung",
        "stance": "NACHUO",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Kyocha Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "29.",
        "korean": "Twigi Ssang Balbadag Anuro Chagi",
        "german": "Gleichzeitiger Doppel-Fußsohlentritt nach innen im Sprung",
        "stance": "GOBURYO",
        "actionLabel": "Doppel-Sprungkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Landung in der Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "30.",
        "korean": "Kyocha Sangdan Rikwon Yop Taerigi",
        "german": "Hoher Handrückenschlag mit rechts in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "31.",
        "korean": "Chongul Sangdan Pakkatpalmok Yop Makki",
        "german": "Hoher Außenunterarmblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "32.",
        "korean": "Chongul Sangdan Pakkatpalmok Yop Makki",
        "german": "Hoher Außenunterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "33.",
        "korean": "Hugul Twijibo Ollyo Chirugi",
        "german": "Umgedrehter Aufwärtsfauststoß mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "34.",
        "korean": "Pakkuro Chagi",
        "german": "Kick mit der Fußaußenseite (rechts)",
        "stance": "GOBURYO",
        "actionLabel": "Außen-Halbmondkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "35.",
        "korean": "Hugul Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "36.",
        "korean": "Pakkuro Chagi",
        "german": "Kick mit der Fußaußenseite (links)",
        "stance": "GOBURYO",
        "actionLabel": "Außen-Halbmondkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "37.",
        "korean": "Hugul Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "38.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "39.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Moa Junbi Sogi „C“",
        "german": "Geschlossene Vorbereitungsstellung mit überlappenden Händen",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "choi_yong",
    "number": 18,
    "isSpecialForm": false,
    "name": "Choi-Yong",
    "movementCount": 45,
    "beltId": "3dan",
    "beltLabel": "Schwarz (3. Dan)",
    "accentColor": "#00CD9C",
    "shortMeaning": "General & Premier Choe Yeong (14. Jh.)",
    "description": "Die 18. Hyong hat 45 Bewegungen. Choi-Yong (General Choe Yeong) war ein hochrangiger Kommandeur und Premier der Goryeo-Dynastie im 14. Jahrhundert.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Moa Junbi Sogi „C“",
        "german": "Geschlossene Vorbereitungsstellung mit überlappenden Händen",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Dit-Bal Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Twitbal Sangdan Chungjikwon Chirugi",
        "german": "Hoher Mittelknöchelfauststoß mit links im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Twitbal Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Twitbal Sangdan Chungjikwon Chirugi",
        "german": "Hoher Mittelknöchelfauststoß mit rechts im Hinterfußstand",
        "stance": "DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Chongul Sudo Chukyo Makki",
        "german": "Hochblock mit der linken Handkante in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Chongul Anpalmok Makki",
        "german": "Innenunterarmblock mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Chongul Sudo Chukyo Makki",
        "german": "Hochblock mit der rechten Handkante in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Chongul Anpalmok Makki",
        "german": "Innenunterarmblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Hugul Hadan Sudo Taebi Makki",
        "german": "Tiefer Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Tollyo Chagi",
        "german": "Rundkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Pandae Tollyo Chagi",
        "german": "Fersendrehkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Fersendrehkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit links auf derselben Höhe",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Chongul Palkup Pandae Ap Taerigi",
        "german": "Ellenbogenschlag nach vorne mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Hugul Hadan Sudo Taebi Makki",
        "german": "Tiefer Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Tollyo Chagi",
        "german": "Rundkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Pandae Tollyo Chagi",
        "german": "Fersendrehkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Fersendrehkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts auf derselben Höhe",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Chongul Palkup Pandae Ap Taerigi",
        "german": "Ellenbogenschlag nach vorne mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Chongul Ssang Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten (links oben, rechts unten)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Chongul Ssang Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten (rechts oben, links unten)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Chongul Yopsudo San Makki",
        "german": "Bergblock mit Außenhandkanten in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "26.",
        "korean": "Chongul Yopsudo San Makki",
        "german": "Bergblock mit Außenhandkanten in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "27.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "28.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "29.",
        "korean": "Kyocha Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Ap-Ilbo Chungdan Palmok Taebi Makki",
        "german": "Vorwärtsschritt in Kampfstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "30.",
        "korean": "Chongul Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "31.",
        "korean": "Chongul Sangdan Pyongkwansu Tulki",
        "german": "Hoher flacher Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "32.",
        "korean": "Narani Sangdan Yopsudo Makki",
        "german": "Hoher Außenhandkantenblock mit links in der Parallelstellung",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "33.",
        "korean": "Narani Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Parallelstellung",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "34.",
        "korean": "Goburyo A Junbi Sogi",
        "german": "Linkes Bein zur Vorbereitung des Seitkicks anheben",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "35.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit links in Richtung A",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "36.",
        "korean": "Kyocha Sangdan Rikwon Ap Taerigi",
        "german": "Hoher Handrückenschlag nach vorne mit links in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "37.",
        "korean": "Twit-Pandae Chagi",
        "german": "Rückwärtiger Fersenkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Fersenkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "38.",
        "korean": "Hugul Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit links in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "39.",
        "korean": "Narani Sangdan Yopsudo Makki",
        "german": "Hoher Außenhandkantenblock mit rechts in der Parallelstellung",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "40.",
        "korean": "Narani Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit links in der Parallelstellung",
        "stance": "NARANI",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "41.",
        "korean": "Goburyo Junbi Sogi A",
        "german": "Rechtes Bein zur Vorbereitung des Seitkicks anheben",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "42.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts in Richtung B",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "43.",
        "korean": "Kyocha Sangdan Rikwon Ap Taerigi",
        "german": "Hoher Handrückenschlag nach vorne mit rechts in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "44.",
        "korean": "Twit-Pandae Chagi",
        "german": "Rückwärtiger Fersenkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Fersenkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "45.",
        "korean": "Hugul Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Moa Junbi Sogi „C“",
        "german": "Geschlossene Vorbereitungsstellung mit überlappenden Händen",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "se_jong",
    "number": 19,
    "isSpecialForm": false,
    "name": "Se-Jong",
    "movementCount": 24,
    "beltId": "4dan",
    "beltLabel": "Schwarz (4. Dan)",
    "accentColor": "#1CB0F6",
    "shortMeaning": "König Sejong der Große (Hangul)",
    "description": "Die 19. Hyong hat 24 Bewegungen. Se-Jong (König Sejong der Große) war der 4. König der Joseon-Dynastie und Erfinder des koreanischen Alphabets Hangul.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Moa Junbi Sogi „B“",
        "german": "Geschlossene Vorbereitungsstellung, die linke Hand umschließt die rechte Faust auf Hüfthöhe",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Hugul Ssang Palmok Makki",
        "german": "Zwillingsblock in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Yop Chagi",
        "german": "Seitkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Chongul Palmok Chukyo Makki",
        "german": "Hochblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Kima Chungdan Sudo Yop Taerigi",
        "german": "Mittelhoher Außenhandkantenschlag mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Moa Junbi Sogi „B“",
        "german": "Geschlossene Vorbereitungsstellung B",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Kyocha Sangdan Rikwon Ap Taerigi",
        "german": "Hoher Handrückenschlag nach vorne mit links in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Chongul Sangdan Baro Chirugi",
        "german": "Hoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Chongul Chongkwansu Tulki",
        "german": "Fingerstich mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Chongul Sangdan Rikwon Yop Taerigi",
        "german": "Hoher Handrückenschlag mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "12.",
        "korean": "Kima Changkwon Duro Makki",
        "german": "Hebender Handballenblock mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Dollyo Chagi",
        "german": "Rundkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Kyocha Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der Kreuzstellung",
        "stance": "KYOCHA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Kima Chongkwon Chungdan Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Kima Sangdan Rikwon Ap Taerigi",
        "german": "Hoher Handrückenschlag nach vorne mit links in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": true,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Kima Tu-Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten in der Reiterstellung",
        "stance": "KIMA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Chongul Tu-Pandalson Makki",
        "german": "Block mit beiden Handflächen mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Goburyo Sangdan Pakkatpalmok Yop Makki, Hadan Pakkatpalmok Makki",
        "german": "Hoher und tiefer Außenunterarmblock im Einbeinstand",
        "stance": "GOBURYO",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "20.",
        "korean": "Chongul Ssang Changkwon Nullo Makki",
        "german": "Doppelter Handballenblock nach unten (links oben, rechts unten)",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Oebal Rikwon Ap Taerigi",
        "german": "Handrückenschlag mit rechts in die linke Hand im Einbeinstand am Knie",
        "stance": "OEBAL",
        "actionLabel": "Knie anheben",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Hugul Ssang Yop-Palkup Chirugi",
        "german": "Doppelter seitlicher Ellenbogenstoß in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Hugul Chungdan Sudo Taebi Makki",
        "german": "Mittelhoher Schutzblock mit beiden Handkanten in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Hugul Chungdan Sudo Yop Taerigi",
        "german": "Außenhandkantenschlag mit links zum Ausholen in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "24.",
        "korean": "Hugul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Moa Junbi Sogi „B“",
        "german": "Geschlossene Vorbereitungsstellung, die linke Hand umschließt die rechte Faust auf Hüfthöhe",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  },
  {
    "id": "guensu",
    "number": 20,
    "isSpecialForm": true,
    "name": "Günsu",
    "movementCount": 25,
    "beltId": "special",
    "beltLabel": "Zusatzform · Für alle",
    "accentColor": "#FFC800",
    "shortMeaning": "Entwickelt von Günter & Susanne",
    "description": "Die Zusatzform Günsu hat 25 Bewegungen und ist für alle Gürtelgrade freigeschaltet. Der Name setzt sich aus den Anfängen der Namen ihrer Entwickler zusammen: Günter und Susanne.",
    "steps": [
      {
        "stepLabel": "Junbi",
        "korean": "Moa Junbi Sogi „C“",
        "german": "Geschlossene Vorbereitungsstellung mit überlappenden Händen (links ist oben)",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "1.",
        "korean": "Dolra Dit-Bal Sudo Yop Taerigi",
        "german": "Außenhandkantenschlag mit links im eingedrehten Hinterfußstand",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "2.",
        "korean": "Chongul Chungdan Bandae Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "3.",
        "korean": "Dolra Dit-Bal Sudo Yop Taerigi",
        "german": "Außenhandkantenschlag mit links im eingedrehten Hinterfußstand",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "4.",
        "korean": "Dolra Dit-Bal Hadan Yopsudo Makki, Sangdan Yoksudo Makki",
        "german": "Tiefer Außenhandkantenblock links und hoher Innenhandkantenblock rechts im eingedrehten Hinterfußstand",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "5.",
        "korean": "Dolra Dit-Bal Hadan Yopsudo Makki, Sangdan Yoksudo Makki",
        "german": "Tiefer Außenhandkantenblock rechts und hoher Innenhandkantenblock links im eingedrehten Hinterfußstand",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "6.",
        "korean": "Dolra Dit-Bal Sudo Yok Taerigi",
        "german": "Innenhandkantenschlag mit rechts im eingedrehten Hinterfußstand",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "7.",
        "korean": "Chongul Pandae Chirugi",
        "german": "Seitenverkehrter Fauststoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "8.",
        "korean": "Dolra Dit-Bal Sudo Yop Taerigi",
        "german": "Außenhandkantenschlag mit rechts im eingedrehten Hinterfußstand",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "9.",
        "korean": "Dolra Dit-Bal Hadan Yopsudo Makki, Sangdan Yoksudo Makki",
        "german": "Tiefer Außenhandkantenblock rechts und hoher Innenhandkantenblock links im eingedrehten Hinterfußstand",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "10.",
        "korean": "Dolra Dit-Bal Hadan Yopsudo Makki, Sangdan Yoksudo Makki",
        "german": "Tiefer Außenhandkantenblock links und hoher Innenhandkantenblock rechts im eingedrehten Hinterfußstand",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "11.",
        "korean": "Dolra Dit-Bal Sudo Yok Taerigi",
        "german": "Innenhandkantenschlag mit links im eingedrehten Hinterfußstand",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Zwischenschritt",
        "korean": "Twit-Dolra Ilbo",
        "german": "Ein Schritt nach hinten, eingedreht",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": true
      },
      {
        "stepLabel": "12.",
        "korean": "Chongul Hadan Palmok Makki",
        "german": "Tiefblock mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "13.",
        "korean": "Chongul Chungdan Baro Chirugi",
        "german": "Mittelhoher Fauststoß mit rechts in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "14.",
        "korean": "Chongul Chungdan Changkwon Chirugi",
        "german": "Mittelhoher Handballenstoß mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "15.",
        "korean": "Chongul Sudo Yok Taerigi",
        "german": "Innenhandkantenschlag mit links in der Gangstellung",
        "stance": "CHONGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "16.",
        "korean": "Dolra Dit-Bal Sudo Yok Taerigi",
        "german": "Innenhandkantenschlag mit rechts im eingedrehten Hinterfußstand",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "17.",
        "korean": "Dolra Dit-Bal Sudo Yop Taerigi",
        "german": "Außenhandkantenschlag mit links im eingedrehten Hinterfußstand",
        "stance": "DOLRA_DIT_BAL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "18.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "19.",
        "korean": "Dollyo Chagi",
        "german": "Rundkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "21.",
        "korean": "Twimyo Dollyo Chagi",
        "german": "Gesprungener Rundkick mit rechts",
        "stance": "GOBURYO",
        "actionLabel": "Gesprungener Rundkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "22.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "23.",
        "korean": "Ap Chagi",
        "german": "Frontkick mit rechts als Vorbereitung zum Sprung",
        "stance": "GOBURYO",
        "actionLabel": "Frontkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "24.",
        "korean": "Twimyo Yop Chagi",
        "german": "Gesprungener Seitkick mit links",
        "stance": "GOBURYO",
        "actionLabel": "Sprung-Seitkick",
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "25.",
        "korean": "Hugul Chungdan Palmok Taebi Makki",
        "german": "Kampfstellung in der L-Stellung",
        "stance": "HUGUL",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      },
      {
        "stepLabel": "Paro",
        "korean": "Moa Junbi Sogi „C“",
        "german": "Geschlossene Vorbereitungsstellung mit überlappenden Händen (links ist oben)",
        "stance": "MOA",
        "actionLabel": null,
        "important": false,
        "isIntermediate": false
      }
    ]
  }
];

  const CLASSICAL_HYONGS = ALL_FORMS.filter(f => !f.isSpecialForm);
  const SPECIAL_FORMS = ALL_FORMS.filter(f => f.isSpecialForm);

  function byId(id) {
    return ALL_FORMS.find(f => f.id === id) || null;
  }

  function isFormUnlocked(form, userRank) {
    if (!form) return false;
    if (form.isSpecialForm) return true;
    const req = global.TkdData.rankOf(form.beltId);
    return req < 0 || req <= userRank;
  }

  function overviewImgPath(formId, isDark) {
    return 'assets/hyong_diagrams/' + (isDark ? 'overview_dark' : 'overview_light') + '/' + formId + '.png';
  }

  function stepImgPath(formId, stepIndex) {
    const num = String(Math.max(0, stepIndex)).padStart(3, '0');
    return 'assets/hyong_diagrams/steps/' + formId + '/step_' + num + '.png';
  }

  global.HyongRepository = {
    STANCES, ALL_FORMS, CLASSICAL_HYONGS, SPECIAL_FORMS,
    byId, isFormUnlocked, overviewImgPath, stepImgPath,
  };
})(window);
