/* TKDLingo — Exact 1:1 Data Module (277 Terms, Belts, Ranks, Sections, Achievements & Plan Helpers) */
(function (global) {
  'use strict';

  const TERMS = [
  {
    "id": "10kup",
    "de": [
      "Achtung",
      "Achtung!"
    ],
    "tkd": [
      "Chariot",
      "Cha-Riot"
    ],
    "cat": "Kommandos"
  },
  {
    "id": "10kup",
    "de": [
      "Verbeugung",
      "Verbeugen"
    ],
    "tkd": [
      "Kyongye",
      "Kyong-Ye"
    ],
    "cat": "Kommandos"
  },
  {
    "id": "10kup",
    "de": [
      "Bereitschaft",
      "Fertig machen",
      "In die Startposition",
      "Bereit"
    ],
    "tkd": [
      "Junbi"
    ],
    "cat": "Kommandos"
  },
  {
    "id": "10kup",
    "de": [
      "Anfangen",
      "Start",
      "Starten",
      "Beginnen",
      "Los"
    ],
    "tkd": [
      "Sijak"
    ],
    "cat": "Kommandos"
  },
  {
    "id": "10kup",
    "de": [
      "Stopp",
      "Ende der Übung",
      "Beenden",
      "Ende"
    ],
    "tkd": [
      "Go Mahn"
    ],
    "cat": "Kommandos"
  },
  {
    "id": "10kup",
    "de": [
      "Zurück zur Startposition",
      "Zurück in die Ausgangsstellung",
      "Zurück zur Ausgangsposition",
      "Zurück in die Startposition"
    ],
    "tkd": [
      "Paro"
    ],
    "cat": "Kommandos"
  },
  {
    "id": "9kup",
    "de": [
      "Zu den Landesflaggen",
      "Zu den Landesfahnen",
      "Landesflaggen",
      "Landesfahnen"
    ],
    "tkd": [
      "Gukkiye Daiyo"
    ],
    "cat": "Kommandos"
  },
  {
    "id": "9kup",
    "de": [
      "Achtung wir grüßen unseren Großmeister"
    ],
    "tkd": [
      "Chariot Sabumnim Kyongye",
      "Cha-Riot Sabum-Nim Kyong-Ye"
    ],
    "cat": "Kommandos"
  },
  {
    "id": "9kup",
    "de": [
      "Achtung wir grüßen unseren Meister"
    ],
    "tkd": [
      "Chariot Kyosanim Kyongye",
      "Cha-Riot Kyosa-Nim Kyong-Ye"
    ],
    "cat": "Kommandos"
  },
  {
    "id": "8kup",
    "de": [
      "Achtung wir grüßen unseren Systemgroßmeister"
    ],
    "tkd": [
      "Chariot Kwan-Jang-Nim Kyongye",
      "Cha-Riot Kwan-Jang-Nim Kyong-Ye"
    ],
    "cat": "Kommandos"
  },
  {
    "id": "10kup",
    "de": [
      "Trainingshalle",
      "Taekwondo-Schule",
      "Geistige Halle",
      "Schule"
    ],
    "tkd": [
      "Dojang"
    ],
    "cat": "Dojang"
  },
  {
    "id": "10kup",
    "de": [
      "Trainingsanzug",
      "Taekwondo-Anzug",
      "Anzug"
    ],
    "tkd": [
      "Dobok"
    ],
    "cat": "Dojang"
  },
  {
    "id": "10kup",
    "de": [
      "Gürtel"
    ],
    "tkd": [
      "Ty"
    ],
    "cat": "Dojang"
  },
  {
    "id": "10kup",
    "de": [
      "Großmeister",
      "Großmeister (ab 5. Dan)"
    ],
    "tkd": [
      "Sabumnim",
      "Sabum-Nim"
    ],
    "cat": "Dojang"
  },
  {
    "id": "10kup",
    "de": [
      "Meister",
      "Meister (1.–4. Dan)"
    ],
    "tkd": [
      "Kyosanim",
      "Kyosa-Nim"
    ],
    "cat": "Dojang"
  },
  {
    "id": "10kup",
    "de": [
      "Kampfschrei"
    ],
    "tkd": [
      "Kiap"
    ],
    "cat": "Dojang"
  },
  {
    "id": "10kup",
    "de": [
      "Übungsform",
      "Form"
    ],
    "tkd": [
      "Hyong"
    ],
    "cat": "Dojang"
  },
  {
    "id": "10kup",
    "de": [
      "Grundschultechniken",
      "Grundschule"
    ],
    "tkd": [
      "Gibon-Tongschak",
      "Kibon"
    ],
    "cat": "Dojang"
  },
  {
    "id": "10kup",
    "de": [
      "Schülergrad"
    ],
    "tkd": [
      "Kup"
    ],
    "cat": "Dojang"
  },
  {
    "id": "10kup",
    "de": [
      "Bruchtest"
    ],
    "tkd": [
      "Kyek Pa",
      "Kyekpa"
    ],
    "cat": "Dojang"
  },
  {
    "id": "9kup",
    "de": [
      "Meistergrad"
    ],
    "tkd": [
      "Dan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "9kup",
    "de": [
      "Stilrichtung"
    ],
    "tkd": [
      "Yonmukwan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "9kup",
    "de": [
      "Dreischritt-Kampf",
      "3-Schritt-Kampf"
    ],
    "tkd": [
      "Sambo-Taeryon"
    ],
    "cat": "Dojang"
  },
  {
    "id": "8kup",
    "de": [
      "Selbstverteidigung"
    ],
    "tkd": [
      "Hosinsul"
    ],
    "cat": "Dojang"
  },
  {
    "id": "8kup",
    "de": [
      "Systemgroßmeister"
    ],
    "tkd": [
      "Kwan-Jang-Nim"
    ],
    "cat": "Dojang"
  },
  {
    "id": "7kup",
    "de": [
      "Zweischritt-Kampf",
      "2-Schritt-Kampf"
    ],
    "tkd": [
      "Ibo-Taeryon"
    ],
    "cat": "Dojang"
  },
  {
    "id": "6kup",
    "de": [
      "Freikampf"
    ],
    "tkd": [
      "Chaju Taeryon"
    ],
    "cat": "Dojang"
  },
  {
    "id": "6kup",
    "de": [
      "Kampfkunstschule",
      "Historische Schule"
    ],
    "tkd": [
      "Kwan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "5kup",
    "de": [
      "Einschritt-Kampf",
      "1-Schritt-Kampf"
    ],
    "tkd": [
      "Ilbo-Taeryon"
    ],
    "cat": "Dojang"
  },
  {
    "id": "4kup",
    "de": [
      "Internationaler Großmeister",
      "Weltgroßmeister"
    ],
    "tkd": [
      "Kuk-Je-Nim",
      "Kukjenim"
    ],
    "cat": "Dojang"
  },
  {
    "id": "1kup",
    "de": [
      "1. Dan",
      "erster Dan"
    ],
    "tkd": [
      "Il-Dan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "1kup",
    "de": [
      "2. Dan",
      "zweiter Dan"
    ],
    "tkd": [
      "I-Dan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "1dan",
    "de": [
      "3. Dan",
      "dritter Dan"
    ],
    "tkd": [
      "Sam-Dan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "1dan",
    "de": [
      "4. Dan",
      "vierter Dan"
    ],
    "tkd": [
      "Sa-Dan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "1dan",
    "de": [
      "5. Dan",
      "fünfter Dan"
    ],
    "tkd": [
      "O-Dan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "2dan",
    "de": [
      "6. Dan",
      "sechster Dan"
    ],
    "tkd": [
      "Yuk-Dan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "2dan",
    "de": [
      "7. Dan",
      "siebter Dan"
    ],
    "tkd": [
      "Chil-Dan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "2dan",
    "de": [
      "8. Dan",
      "achter Dan"
    ],
    "tkd": [
      "Pal-Dan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "2dan",
    "de": [
      "9. Dan",
      "neunter Dan"
    ],
    "tkd": [
      "Gu-Dan"
    ],
    "cat": "Dojang"
  },
  {
    "id": "10kup",
    "de": [
      "Eins",
      "1"
    ],
    "tkd": [
      "Hana"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "10kup",
    "de": [
      "Zwei",
      "2"
    ],
    "tkd": [
      "Dul"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "10kup",
    "de": [
      "Drei",
      "3"
    ],
    "tkd": [
      "Set"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "10kup",
    "de": [
      "Vier",
      "4"
    ],
    "tkd": [
      "Net"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "10kup",
    "de": [
      "Fünf",
      "5"
    ],
    "tkd": [
      "Daseot"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "10kup",
    "de": [
      "Sechs",
      "6"
    ],
    "tkd": [
      "Yeoseot"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "10kup",
    "de": [
      "Sieben",
      "7"
    ],
    "tkd": [
      "Ilgop"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "10kup",
    "de": [
      "Acht",
      "8"
    ],
    "tkd": [
      "Yeodeol"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "10kup",
    "de": [
      "Neun",
      "9"
    ],
    "tkd": [
      "Ahop"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "10kup",
    "de": [
      "Zehn",
      "10"
    ],
    "tkd": [
      "Yeol"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "8kup",
    "de": [
      "Elf",
      "11"
    ],
    "tkd": [
      "Yeol-Hana"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "8kup",
    "de": [
      "Zwanzig",
      "20"
    ],
    "tkd": [
      "Seu-Mul"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "8kup",
    "de": [
      "Dreißig",
      "30"
    ],
    "tkd": [
      "Seo-Reun"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "7kup",
    "de": [
      "Vierzig",
      "40"
    ],
    "tkd": [
      "Ma-Heun"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "7kup",
    "de": [
      "Fünfzig",
      "50"
    ],
    "tkd": [
      "Swin"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "6kup",
    "de": [
      "Sechzig",
      "60"
    ],
    "tkd": [
      "Ye-Sun"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "6kup",
    "de": [
      "Siebzig",
      "70"
    ],
    "tkd": [
      "Il-Reun"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "5kup",
    "de": [
      "Achtzig",
      "80"
    ],
    "tkd": [
      "Yeo-Deun"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "5kup",
    "de": [
      "Neunzig",
      "90"
    ],
    "tkd": [
      "A-Heun"
    ],
    "cat": "Zahlen"
  },
  {
    "id": "10kup",
    "de": [
      "Vorne",
      "Vorn",
      "Vorwärts"
    ],
    "tkd": [
      "Ap"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "10kup",
    "de": [
      "Hinten",
      "Rückwärts"
    ],
    "tkd": [
      "Twit",
      "Dit"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "10kup",
    "de": [
      "Seite",
      "Seitlich",
      "Seitwärts",
      "Seit-"
    ],
    "tkd": [
      "Yop"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "10kup",
    "de": [
      "Innen",
      "Innenseite"
    ],
    "tkd": [
      "An"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "10kup",
    "de": [
      "Außen",
      "Außenseite"
    ],
    "tkd": [
      "Pakkat"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "10kup",
    "de": [
      "Oben",
      "Kopfhöhe"
    ],
    "tkd": [
      "Sangdan"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "10kup",
    "de": [
      "Unten",
      "Füße bis zur Hüfte"
    ],
    "tkd": [
      "Hadan"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "10kup",
    "de": [
      "Mitte",
      "Hüfte bis zum Hals"
    ],
    "tkd": [
      "Chungdan"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "10kup",
    "de": [
      "Rund",
      "Drehen, rund"
    ],
    "tkd": [
      "Dollyo",
      "Tollyo"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "10kup",
    "de": [
      "Seitenverkehrt",
      "Gegenseite"
    ],
    "tkd": [
      "Bandae",
      "Pandae"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "9kup",
    "de": [
      "Aufwärts"
    ],
    "tkd": [
      "Chukyo"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "9kup",
    "de": [
      "Doppelt",
      "Zwilling"
    ],
    "tkd": [
      "Ssang"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "8kup",
    "de": [
      "Abwärts",
      "Von oben nach unten"
    ],
    "tkd": [
      "Naeryo"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "8kup",
    "de": [
      "Anheben",
      "Nach oben führen"
    ],
    "tkd": [
      "Ollyo"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "7kup",
    "de": [
      "Drehen",
      "Kehrtwendung"
    ],
    "tkd": [
      "Dolra"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "7kup",
    "de": [
      "Von außen nach innen",
      "Nach innen"
    ],
    "tkd": [
      "Anuro"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "7kup",
    "de": [
      "Von innen nach außen",
      "Nach außen"
    ],
    "tkd": [
      "Pakkuro"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "5kup",
    "de": [
      "Nach unten"
    ],
    "tkd": [
      "Nullo"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "5kup",
    "de": [
      "Umgedreht"
    ],
    "tkd": [
      "Twijibo"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "4kup",
    "de": [
      "Gesprungen",
      "Im Sprung"
    ],
    "tkd": [
      "Twimyo"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "3kup",
    "de": [
      "Im Sprung gedreht",
      "Gesprungen, im Sprung gedreht"
    ],
    "tkd": [
      "Twimyo Dolra"
    ],
    "cat": "Richtungen"
  },
  {
    "id": "10kup",
    "de": [
      "Stoß"
    ],
    "tkd": [
      "Chirugi"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "10kup",
    "de": [
      "Block"
    ],
    "tkd": [
      "Makki"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "10kup",
    "de": [
      "Kick"
    ],
    "tkd": [
      "Chagi"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "10kup",
    "de": [
      "Stellung"
    ],
    "tkd": [
      "Sogi"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "10kup",
    "de": [
      "Faust"
    ],
    "tkd": [
      "Kwon"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "10kup",
    "de": [
      "Unterarm"
    ],
    "tkd": [
      "Palmok"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "10kup",
    "de": [
      "Handkante"
    ],
    "tkd": [
      "Sudo"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "10kup",
    "de": [
      "Beinschwung",
      "Hochziehen"
    ],
    "tkd": [
      "Olligi"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "9kup",
    "de": [
      "Innenseite des Unterarms"
    ],
    "tkd": [
      "An Palmok",
      "Anpalmok"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "9kup",
    "de": [
      "Außenseite des Unterarms"
    ],
    "tkd": [
      "Pakkatpalmok",
      "Pakkat Palmok"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "9kup",
    "de": [
      "Schlag"
    ],
    "tkd": [
      "Taerigi"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "8kup",
    "de": [
      "Innenhandkante"
    ],
    "tkd": [
      "Yoksudo",
      "Yok Sudo"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "8kup",
    "de": [
      "Außenhandkante"
    ],
    "tkd": [
      "Yopsudo"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "8kup",
    "de": [
      "Faustrücken",
      "Handrücken"
    ],
    "tkd": [
      "Rikwon",
      "Dung Chu Mu"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "8kup",
    "de": [
      "Stich"
    ],
    "tkd": [
      "Tulki"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "8kup",
    "de": [
      "Fingerspitze"
    ],
    "tkd": [
      "Kwansu"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "8kup",
    "de": [
      "Befreiung",
      "Befreiungsbewegung"
    ],
    "tkd": [
      "Baegi"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "7kup",
    "de": [
      "Fußspann",
      "Spann"
    ],
    "tkd": [
      "Baldeung"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "7kup",
    "de": [
      "Seitenfaust",
      "Hammerfaust"
    ],
    "tkd": [
      "Yukwon"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "6kup",
    "de": [
      "Ellenbogen",
      "Ellbogen"
    ],
    "tkd": [
      "Palkup"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "5kup",
    "de": [
      "Handballen"
    ],
    "tkd": [
      "Changkwon"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "5kup",
    "de": [
      "Bogenhand"
    ],
    "tkd": [
      "Pandalson"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "5kup",
    "de": [
      "Knie"
    ],
    "tkd": [
      "Mureup"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "4kup",
    "de": [
      "Kopf greifen"
    ],
    "tkd": [
      "Mori Chapki"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "4kup",
    "de": [
      "Sprung",
      "Hoher Sprung"
    ],
    "tkd": [
      "Twigi"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "1kup",
    "de": [
      "Mittelknöchelfaust"
    ],
    "tkd": [
      "Chungjikwon"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "1dan",
    "de": [
      "Handrücken (offene Hand)",
      "Offener Handrücken"
    ],
    "tkd": [
      "Sondung"
    ],
    "cat": "Technikarten"
  },
  {
    "id": "10kup",
    "de": [
      "Fauststoß mittlere Höhe",
      "Gerader Fauststoß",
      "Mittelhoher Fauststoß"
    ],
    "tkd": [
      "Chongkwon Chungdan Chirugi",
      "Chongkwon Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "10kup",
    "de": [
      "Fauststoß obere Höhe",
      "Hoher Fauststoß"
    ],
    "tkd": [
      "Chongkwon Sangdan Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "10kup",
    "de": [
      "Gleichseitiger Stoß",
      "Gewichtsseite"
    ],
    "tkd": [
      "Baro Chirugi",
      "Chungdan Baro Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "10kup",
    "de": [
      "Seitenverkehrter Stoß",
      "Gegengewichtsseite"
    ],
    "tkd": [
      "Bandae Chirugi",
      "Chungdan Bandae Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "10kup",
    "de": [
      "Außenhandkantenschlag",
      "Schlag mit der Außenhandkante"
    ],
    "tkd": [
      "Sudo Yop Taerigi",
      "Yopsudo Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "10kup",
    "de": [
      "Handrückenschlag",
      "Seitlicher Handrückenschlag"
    ],
    "tkd": [
      "Rikwon Taerigi",
      "Rikwon Yop Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "8kup",
    "de": [
      "Gerader Fingerstich"
    ],
    "tkd": [
      "Chongkwansu Tulki"
    ],
    "cat": "Angriff"
  },
  {
    "id": "7kup",
    "de": [
      "Außenhandkantenschlag nach innen"
    ],
    "tkd": [
      "Yopsudo Anuro Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "7kup",
    "de": [
      "Doppelter seitlicher Hammerfaustschlag",
      "Doppelter Seitenfaustschlag"
    ],
    "tkd": [
      "Ssang Yukwon Yop Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "6kup",
    "de": [
      "Ellenbogenschlag",
      "Ellbogenschlag",
      "Schlag mit dem Ellenbogen"
    ],
    "tkd": [
      "Palkup Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "6kup",
    "de": [
      "Frontaler Ellenbogenschlag",
      "Ellenbogenschlag nach vorne"
    ],
    "tkd": [
      "Palkup Pandae Ap Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "5kup",
    "de": [
      "Aufwärts-Ellenbogenschlag",
      "Ellenbogenschlag von unten nach oben"
    ],
    "tkd": [
      "Palkup Ap Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "5kup",
    "de": [
      "Doppelfauststoß"
    ],
    "tkd": [
      "Ssang Kwon Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "5kup",
    "de": [
      "Umgedrehter Fauststoß",
      "Umgedrehter Stoß"
    ],
    "tkd": [
      "Twijibo Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "5kup",
    "de": [
      "Hoher vertikaler Doppelfauststoß",
      "Hoher Doppelfauststoß"
    ],
    "tkd": [
      "Sangdan Ssang-Kwon Sewo Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "5kup",
    "de": [
      "Mittelhoher umgedrehter Doppelfauststoß",
      "Umgedrehter Doppelfauststoß"
    ],
    "tkd": [
      "Chungdan Ssang-Kwon Twijibo Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "5kup",
    "de": [
      "Winkelfauststoß",
      "Winkelfaust"
    ],
    "tkd": [
      "Kiokja Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "4kup",
    "de": [
      "Ellenbogenstoß"
    ],
    "tkd": [
      "Palkup Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "4kup",
    "de": [
      "Doppelter Ellenbogenstoß zur Seite",
      "Doppelter seitlicher Ellenbogenstoß"
    ],
    "tkd": [
      "Ssang Palkup Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "4kup",
    "de": [
      "Umgedrehter Fingerstich"
    ],
    "tkd": [
      "Twijibo-Kwansu Tulki"
    ],
    "cat": "Angriff"
  },
  {
    "id": "4kup",
    "de": [
      "Waagerechter Fingerstich"
    ],
    "tkd": [
      "Pyongkwansu Tulki"
    ],
    "cat": "Angriff"
  },
  {
    "id": "3kup",
    "de": [
      "Aufwärtsstoß",
      "Aufwärtsschlag",
      "Uppercut",
      "Aufwertiger Stoß"
    ],
    "tkd": [
      "Ollyo Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "3kup",
    "de": [
      "Umgedrehter Aufwärtsstoß",
      "Aufwärtsschlag mit gedrehter Faust"
    ],
    "tkd": [
      "Twijibo Ollyo Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "3kup",
    "de": [
      "Außenhandkantenschlag abwärts",
      "Abwärtsschlag mit der Außenhandkante"
    ],
    "tkd": [
      "Yopsudo Naeryo Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "3kup",
    "de": [
      "Doppelter Ellenbogenstoß nach hinten",
      "Ellenbogenstoß nach hinten-seitlich"
    ],
    "tkd": [
      "Ssang Yop-Palkup Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "3kup",
    "de": [
      "Innenhandkantenschlag",
      "Schlag mit der Innenhandkante"
    ],
    "tkd": [
      "Yoksudo Taerigi",
      "Sudo Yok Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "3kup",
    "de": [
      "Innenhandkantenschlag nach außen"
    ],
    "tkd": [
      "Yoksudo Pakkuro Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "2kup",
    "de": [
      "Doppelter tiefer Fingerstich",
      "Tiefer Doppelfingerstich"
    ],
    "tkd": [
      "Hadan Ssang Pyongkwansu Tulki"
    ],
    "cat": "Angriff"
  },
  {
    "id": "2kup",
    "de": [
      "Hammerfaustschlag",
      "Hammerfaust (von oben)",
      "Abwärtsschlag mit der Hammerfaust"
    ],
    "tkd": [
      "Naeryo Yukwon Taerigi",
      "Yukwon Naeryo Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1kup",
    "de": [
      "Rückwärtiger Ellenbogenstoß",
      "Ellenbogenstoß nach hinten"
    ],
    "tkd": [
      "Twit-Palkup Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1kup",
    "de": [
      "Horizontaler Doppelfauststoß",
      "Horizontaler Fauststoß zur Seite"
    ],
    "tkd": [
      "Supyong Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1kup",
    "de": [
      "Tiefe Hammerfaust nach innen",
      "Tiefer Hammerfaustschlag nach innen"
    ],
    "tkd": [
      "Hadan Anuro Yukwon Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1kup",
    "de": [
      "Mittelknöchelfauststoß",
      "Stoß mit dem Mittelknöchel"
    ],
    "tkd": [
      "Chungjikwon Chirugi",
      "Chungdan Chungjikwon Chirugi",
      "Sangdan Chungjikwon Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1dan",
    "de": [
      "U-förmiger Doppelfauststoß",
      "U-Fauststoß"
    ],
    "tkd": [
      "Tigutcha Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1dan",
    "de": [
      "Handrückenschlag (offene Hand)",
      "Offener Handrückenschlag"
    ],
    "tkd": [
      "Sondung Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1dan",
    "de": [
      "Zweifingerstich",
      "2-Finger-Stich"
    ],
    "tkd": [
      "I-Ji-Kwansu Tulki"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1dan",
    "de": [
      "Doppelter Außenhandkantenschlag",
      "Außenhandkantenschlag mit beiden Armen"
    ],
    "tkd": [
      "Ssang Yopsudo Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1dan",
    "de": [
      "Schlag mit der Bogenhand",
      "Bogenhandschlag"
    ],
    "tkd": [
      "Pandalson Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1dan",
    "de": [
      "Handballenstoß"
    ],
    "tkd": [
      "Changkwon Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1dan",
    "de": [
      "Bogenfaust"
    ],
    "tkd": [
      "Pandal Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1dan",
    "de": [
      "Tiefer Bogenfaust-Doppelstoß",
      "Tiefer Doppelfauststoß nach innen"
    ],
    "tkd": [
      "Hadan Ssang-Kwon Pandal Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "1dan",
    "de": [
      "Hoher Bogenfaust-Doppelstoß",
      "Hoher Doppelfauststoß nach innen"
    ],
    "tkd": [
      "Sangdan Ssang-Kwon Pandal Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "2dan",
    "de": [
      "Tiefer Doppelfauststoß",
      "Tiefer Stoß mit beiden Fäusten"
    ],
    "tkd": [
      "Hadan Ssang-Kwon Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "3dan",
    "de": [
      "Ellenbogenstoß abwärts",
      "Nach unten gerichteter Ellenbogenstoß"
    ],
    "tkd": [
      "Palkup Naeryo Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "3dan",
    "de": [
      "Doppelter Außenhandkantenschlag nach innen",
      "Beidarmiger Handkantenschlag nach innen"
    ],
    "tkd": [
      "Ssang Yopsudo Anuro Taerigi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "3dan",
    "de": [
      "Fauststoß nach unten",
      "Nach unten gerichteter Fauststoß"
    ],
    "tkd": [
      "Nullo Chirugi"
    ],
    "cat": "Angriff"
  },
  {
    "id": "10kup",
    "de": [
      "Tiefblock"
    ],
    "tkd": [
      "Hadan Makki",
      "Palmok Hadan Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "10kup",
    "de": [
      "Mittelblock"
    ],
    "tkd": [
      "Chungdan Makki",
      "Anpalmok Chungdan Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "10kup",
    "de": [
      "Hochblock"
    ],
    "tkd": [
      "Sangdan Makki",
      "Sangdan Chukyo Makki",
      "Palmok Sangdan Chukyo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "10kup",
    "de": [
      "Unterarmblock",
      "Block mit dem Unterarm"
    ],
    "tkd": [
      "Palmok Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "10kup",
    "de": [
      "Block mit der Innenseite des Unterarms",
      "Unterarmblock (Innenseite)"
    ],
    "tkd": [
      "An Palmok Makki",
      "Anpalmok Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "10kup",
    "de": [
      "Block mit der Außenseite des Unterarms",
      "Unterarmblock (Außenseite)"
    ],
    "tkd": [
      "Pakkatpalmok Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "10kup",
    "de": [
      "Schutzblock"
    ],
    "tkd": [
      "Taebi Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "10kup",
    "de": [
      "Kampfstellung"
    ],
    "tkd": [
      "Palmok Taebi Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "9kup",
    "de": [
      "Handkanten-Schutzblock",
      "Schutzblock mit den Außenhandkanten",
      "Offene Kampfstellung"
    ],
    "tkd": [
      "Sudo Taebi Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "9kup",
    "de": [
      "Zwillingsblock mit den Unterarmen",
      "Zwillingsblock (Unterarme)"
    ],
    "tkd": [
      "Ssang Palmok Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "8kup",
    "de": [
      "Keilblock",
      "Keilförmiger Block"
    ],
    "tkd": [
      "Hechyo Makki",
      "Palmok Hechyo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "8kup",
    "de": [
      "Befreiungsbewegung mit dem Unterarm",
      "Unterarm-Befreiung"
    ],
    "tkd": [
      "Palmok Baegi"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "7kup",
    "de": [
      "Kreisblock",
      "Kreisförmiger Unterarmblock"
    ],
    "tkd": [
      "Palmok Tollimyo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "6kup",
    "de": [
      "Außenhandkantenblock",
      "Block mit der Außenhandkante"
    ],
    "tkd": [
      "Yopsudo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "6kup",
    "de": [
      "Verstärkter Unterarmblock"
    ],
    "tkd": [
      "Tu-Palmok Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "6kup",
    "de": [
      "Zwillingsblock mit den Handkanten",
      "Zwillingsblock (Handkanten)"
    ],
    "tkd": [
      "Ssang Sudo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "5kup",
    "de": [
      "Innenhandkantenblock",
      "Block mit der Innenhandkante"
    ],
    "tkd": [
      "Yoksudo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "5kup",
    "de": [
      "Block mit beiden Handflächen",
      "Doppelter Bogenhandblock"
    ],
    "tkd": [
      "Tu-Pandalson Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "5kup",
    "de": [
      "Aufwärtsblock (Handballen)",
      "Aufwärtsgeführter Handballenblock",
      "Aufwärtsblock"
    ],
    "tkd": [
      "Changkwon Ollyo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "5kup",
    "de": [
      "Kreuzblock"
    ],
    "tkd": [
      "Kyocha Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "5kup",
    "de": [
      "Hoher Kreuzblock mit Fäusten",
      "Hochblock mit gekreuzten Fäusten"
    ],
    "tkd": [
      "Kyochajumok Chukyo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "5kup",
    "de": [
      "Druckblock mit beiden Handballen",
      "Doppelter Druckblock"
    ],
    "tkd": [
      "Ssang Changkwon Nullo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "5kup",
    "de": [
      "Stockabwehr",
      "U-förmiger Block"
    ],
    "tkd": [
      "Mongdong Dollyo Makki",
      "Mongdong Tollyo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "4kup",
    "de": [
      "Bergblock",
      "Bergblock nach innen"
    ],
    "tkd": [
      "San Makki",
      "Palmok San Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "4kup",
    "de": [
      "Bergblock nach außen",
      "Bergblock mit den Außenunterarmen"
    ],
    "tkd": [
      "Pakkatpalmok San Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "4kup",
    "de": [
      "Tiefer Kreuzblock mit Fäusten",
      "Tiefer Block mit gekreuzten Fäusten"
    ],
    "tkd": [
      "Kyochajumok Nullo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "4kup",
    "de": [
      "Tiefer verstärkter Unterarmblock",
      "Verstärkter Unterarmblock (unten)"
    ],
    "tkd": [
      "Hadan Tu-Palmok Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "4kup",
    "de": [
      "Tiefer Handkanten-Schutzblock",
      "Tiefer Schutzblock mit Außenhandkanten"
    ],
    "tkd": [
      "Hadan Sudo Taebi Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "3kup",
    "de": [
      "Schiebender Block",
      "Schiebender Handballenblock"
    ],
    "tkd": [
      "Changkwon Miro Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "3kup",
    "de": [
      "Handkantenkreuzblock",
      "Kreuzblock mit Handkanten"
    ],
    "tkd": [
      "Kyochasudo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "3kup",
    "de": [
      "Doppelter Aufwärtsblock",
      "Aufwärtsgeführter Doppelblock (Handballen)"
    ],
    "tkd": [
      "Ssang Changkwon Ollyo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "1kup",
    "de": [
      "Keilblock mit den Innenunterarmen",
      "Keilförmiger Block (Innenunterarme)"
    ],
    "tkd": [
      "Anpalmok Hechyo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "1kup",
    "de": [
      "Tiefer frontaler Unterarmblock",
      "Tiefer geschobener Block"
    ],
    "tkd": [
      "Hadan Palmok Ap Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "1kup",
    "de": [
      "Innenhandkanten-Schutzblock",
      "Schutzblock mit den Innenhandkanten"
    ],
    "tkd": [
      "Yoksudo Taebi Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "1kup",
    "de": [
      "Tiefer Innenhandkanten-Schutzblock",
      "Tiefer Schutzblock (Innenhandkante)"
    ],
    "tkd": [
      "Hadan Yoksudo Taebi Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "1kup",
    "de": [
      "Schaufelblock"
    ],
    "tkd": [
      "Changkwon Duro",
      "Changkwon Duro Makki",
      "Duro Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "1kup",
    "de": [
      "9-förmiger Block",
      "Neunerblock"
    ],
    "tkd": [
      "Kutcha Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "1kup",
    "de": [
      "Tiefer Außenhandkantenblock",
      "Tiefblock mit Außenhandkante"
    ],
    "tkd": [
      "Hadan Yopsudo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "1dan",
    "de": [
      "Befreiungsbewegung mit den Ellenbogen",
      "Ellenbogen-Befreiung"
    ],
    "tkd": [
      "Yop-Palkup Ollyo Baegi"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "1dan",
    "de": [
      "Hoher Kreuzblock mit Handkanten",
      "Hochblock mit gekreuzten Handkanten"
    ],
    "tkd": [
      "Kyochasudo Chukyo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "1dan",
    "de": [
      "Druckblock mit Handballen (Hüfte)",
      "Gestoßener Handballen-Druckblock"
    ],
    "tkd": [
      "Tu-Changkwon Nullo Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "2dan",
    "de": [
      "Hoher Innenhandkanten-Schutzblock",
      "Hoher Schutzblock (Innenhandkante)"
    ],
    "tkd": [
      "Sangdan Yoksudo Taebi Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "3dan",
    "de": [
      "Doppelter Tiefblock zur Seite",
      "Tiefer Doppelblock (Unterarme)"
    ],
    "tkd": [
      "Hadan Ssang Palmok Yop Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "3dan",
    "de": [
      "Bergblock mit Außenhandkanten",
      "Offener Bergblock"
    ],
    "tkd": [
      "Yopsudo San Makki"
    ],
    "cat": "Abwehr"
  },
  {
    "id": "10kup",
    "de": [
      "Frontkick"
    ],
    "tkd": [
      "Ap Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "10kup",
    "de": [
      "Rundkick"
    ],
    "tkd": [
      "Dollyo Chagi",
      "Tollyo Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "10kup",
    "de": [
      "Seitkick"
    ],
    "tkd": [
      "Yop Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "10kup",
    "de": [
      "Fersendrehschlag",
      "Fersendrehkick",
      "Drehkick"
    ],
    "tkd": [
      "Pandae Dollyo Chagi",
      "Pandae Tollyo Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "10kup",
    "de": [
      "Frontaler Beinschwung",
      "Beinschwung nach vorne"
    ],
    "tkd": [
      "Ap Olligi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "10kup",
    "de": [
      "Runder Beinschwung",
      "Beinschwung rund"
    ],
    "tkd": [
      "Dollyo Olligi",
      "Tollyo Olligi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "10kup",
    "de": [
      "Seitlicher Beinschwung",
      "Beinschwung seitlich"
    ],
    "tkd": [
      "Yop Olligi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "8kup",
    "de": [
      "Rückwärtstritt"
    ],
    "tkd": [
      "Twit Chagi",
      "Dit Chagi",
      "Dwit Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "8kup",
    "de": [
      "Beinschwung von oben",
      "Axttritt",
      "Abwärtskick"
    ],
    "tkd": [
      "Naeryo Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "7kup",
    "de": [
      "Fußspanntritt",
      "Spannkick",
      "Kick mit dem Spann",
      "Kick mit dem Fußspann"
    ],
    "tkd": [
      "Baldeung Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "7kup",
    "de": [
      "Kick nach innen"
    ],
    "tkd": [
      "Anuro Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "7kup",
    "de": [
      "Kick nach außen"
    ],
    "tkd": [
      "Pakkuro Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "6kup",
    "de": [
      "Fersenkick"
    ],
    "tkd": [
      "Pandae Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "6kup",
    "de": [
      "Kick aus der Drehung",
      "Gedrehter Kick"
    ],
    "tkd": [
      "Dolra Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "5kup",
    "de": [
      "Kniestoß",
      "Kniekick"
    ],
    "tkd": [
      "Mureup Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "5kup",
    "de": [
      "Twist-Kick"
    ],
    "tkd": [
      "Pituro Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "4kup",
    "de": [
      "Gesprungener Frontkick",
      "Sprung-Frontkick"
    ],
    "tkd": [
      "Twimyo Ap Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "4kup",
    "de": [
      "Gedrehter Seitkick",
      "Dreh-Seitkick"
    ],
    "tkd": [
      "Dolra Yop Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "3kup",
    "de": [
      "Sprungkick",
      "Gesprungener Kick"
    ],
    "tkd": [
      "Twimyo Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "3kup",
    "de": [
      "Gesprungener Seitkick",
      "Sprung-Seitkick"
    ],
    "tkd": [
      "Twimyo Yop Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "2kup",
    "de": [
      "Gesprungener Rundkick",
      "Sprung-Rundkick"
    ],
    "tkd": [
      "Twimyo Dollyo Chagi",
      "Twimyo Tollyo Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "2kup",
    "de": [
      "Gesprungener gedrehter Seitkick",
      "Gedrehter Seitkick im Sprung"
    ],
    "tkd": [
      "Twimyo Dolra Yop Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "2kup",
    "de": [
      "Gesprungener Fersendrehschlag",
      "Fersendrehschlag im Sprung"
    ],
    "tkd": [
      "Twimyo Pandae Dollyo Chagi",
      "Twimyo Pandae Tollyo Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "1dan",
    "de": [
      "360° Fersenkick",
      "360° Fersendrehschlag"
    ],
    "tkd": [
      "360° Twimyo Pandae Dollyo Chagi",
      "360° Twimyo Pandae Tollyo Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "1dan",
    "de": [
      "360° Rundkick",
      "360° gesprungener Rundkick"
    ],
    "tkd": [
      "360° Twimyo Dollyo Chagi",
      "360° Twimyo Tollyo Chagi"
    ],
    "cat": "Kicks"
  },
  {
    "id": "10kup",
    "de": [
      "Gangstellung",
      "Vorwärtsstellung"
    ],
    "tkd": [
      "Chongul Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "10kup",
    "de": [
      "L-Stellung"
    ],
    "tkd": [
      "Hugul Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "10kup",
    "de": [
      "Geschlossene Stellung"
    ],
    "tkd": [
      "Moa Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "10kup",
    "de": [
      "Parallele Stellung",
      "Schulterbreite Stellung"
    ],
    "tkd": [
      "Narani Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "10kup",
    "de": [
      "Reiterstellung"
    ],
    "tkd": [
      "Kima Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "8kup",
    "de": [
      "Hinterfußstand"
    ],
    "tkd": [
      "Dit-Bal Sogi",
      "Twit-Bal Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "8kup",
    "de": [
      "Eingedrehter Hinterfußstand"
    ],
    "tkd": [
      "Dolra Dit-Bal Sogi",
      "Dolra Twit-Bal Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "7kup",
    "de": [
      "Einbeinstand Typ A",
      "Seitkick-Vorbereitung (Einbeinstand)"
    ],
    "tkd": [
      "Goburyo Sogi A",
      "Guburyo Sogi A"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "6kup",
    "de": [
      "Kreuzstellung"
    ],
    "tkd": [
      "Kyocha Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "5kup",
    "de": [
      "Tiefe Gangstellung",
      "Vertiefte Gangstellung",
      "Tiefe Stellung",
      "Vertiefte Stellung"
    ],
    "tkd": [
      "Nachuo Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "3kup",
    "de": [
      "Vertikale Stellung"
    ],
    "tkd": [
      "Soojik Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "3kup",
    "de": [
      "Einbeinstand Typ B",
      "Rückkick-Vorbereitung (Einbeinstand)"
    ],
    "tkd": [
      "Goburyo Sogi B",
      "Guburyo Sogi B"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "1dan",
    "de": [
      "Einbeinstand",
      "Einbeinstand am Knie"
    ],
    "tkd": [
      "Oebal Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "1dan",
    "de": [
      "Kniestand"
    ],
    "tkd": [
      "Mureup Sogi"
    ],
    "cat": "Stellungen"
  },
  {
    "id": "10kup",
    "de": [
      "19"
    ],
    "tkd": [
      "Chon-Ji"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "10kup",
    "de": [
      "25"
    ],
    "tkd": [
      "Günsu"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "9kup",
    "de": [
      "21"
    ],
    "tkd": [
      "Dan-Gun"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "8kup",
    "de": [
      "24"
    ],
    "tkd": [
      "Do-San"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "7kup",
    "de": [
      "28"
    ],
    "tkd": [
      "Won-Hyo"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "6kup",
    "de": [
      "38"
    ],
    "tkd": [
      "Yul-Gok"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "5kup",
    "de": [
      "32"
    ],
    "tkd": [
      "Chung-Gun"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "4kup",
    "de": [
      "37"
    ],
    "tkd": [
      "Toi-Gye"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "3kup",
    "de": [
      "29"
    ],
    "tkd": [
      "Hwa-Rang"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "3kup",
    "de": [
      "30"
    ],
    "tkd": [
      "Chung-Moo",
      "Chung-Mu"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "2kup",
    "de": [
      "39"
    ],
    "tkd": [
      "Gwang-Gae"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "1kup",
    "de": [
      "36"
    ],
    "tkd": [
      "Po-Eun"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "1kup",
    "de": [
      "44"
    ],
    "tkd": [
      "Ge-Baek",
      "Gae-Baek"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "1dan",
    "de": [
      "68"
    ],
    "tkd": [
      "Yoo-Sin"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "1dan",
    "de": [
      "52"
    ],
    "tkd": [
      "Chung-Jang"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "2dan",
    "de": [
      "42"
    ],
    "tkd": [
      "Ul-Ji"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "2dan",
    "de": [
      "33"
    ],
    "tkd": [
      "Sam-Il"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "3dan",
    "de": [
      "39"
    ],
    "tkd": [
      "Ko-Dang"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "3dan",
    "de": [
      "45"
    ],
    "tkd": [
      "Choi-Yong"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "4dan",
    "de": [
      "24"
    ],
    "tkd": [
      "Se-Jong"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "5dan",
    "de": [
      "56"
    ],
    "tkd": [
      "Tong-Il"
    ],
    "cat": "Hyong Bewegungen"
  },
  {
    "id": "10kup",
    "de": [
      "Himmel und Erde",
      "Anfang"
    ],
    "tkd": [
      "Chon-Ji"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "10kup",
    "de": [
      "Günter und Susanne",
      "Zusatzform"
    ],
    "tkd": [
      "Günsu"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "9kup",
    "de": [
      "Gründer Koreas",
      "König von Korea",
      "2333 v. Chr."
    ],
    "tkd": [
      "Dan-Gun"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "8kup",
    "de": [
      "Patriot und Schriftgelehrter",
      "Ahn Chang-Ho"
    ],
    "tkd": [
      "Do-San"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "7kup",
    "de": [
      "Buddhismus in Korea",
      "Sol Sedang"
    ],
    "tkd": [
      "Won-Hyo"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "6kup",
    "de": [
      "Konfuzius von Korea",
      "Yi I"
    ],
    "tkd": [
      "Yul-Gok"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "5kup",
    "de": [
      "Ahn Jung-Geun",
      "Freiheitskämpfer",
      "Hinrichtung mit 32 Jahren"
    ],
    "tkd": [
      "Chung-Gun"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "4kup",
    "de": [
      "Gründer des Neo-Konfuzianismus",
      "Yi Hwang",
      "Gelehrter"
    ],
    "tkd": [
      "Toi-Gye"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "3kup",
    "de": [
      "Jugendgruppe Hwa-Rang",
      "5 Mitglieder",
      "Vereinigung von Korea"
    ],
    "tkd": [
      "Hwa-Rang"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "3kup",
    "de": [
      "Admiral Yi Sun-Sin",
      "erstes gepanzertes Schiff"
    ],
    "tkd": [
      "Chung-Moo",
      "Chung-Mu"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "2kup",
    "de": [
      "König von Goguryeo"
    ],
    "tkd": [
      "Gwang-Gae"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "1kup",
    "de": [
      "Vater des Neo-Konfuzianismus",
      "Gogoryeo-Dynastie",
      "Gelehrter"
    ],
    "tkd": [
      "Po-Eun"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "1kup",
    "de": [
      "General",
      "Baekje-Reich",
      "Strenger Militärgeist"
    ],
    "tkd": [
      "Ge-Baek",
      "Gae-Baek"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "1dan",
    "de": [
      "General",
      "Silla-Dynastie",
      "Vereinigung der 3 Königreiche"
    ],
    "tkd": [
      "Yoo-Sin"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "1dan",
    "de": [
      "General",
      "Joseon-Dynastie"
    ],
    "tkd": [
      "Chung-Jang"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "2dan",
    "de": [
      "General",
      "Goguryeo-Dynastie",
      "Abwehr einer Sui-Invasion"
    ],
    "tkd": [
      "Ul-Ji"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "2dan",
    "de": [
      "Unabhängigkeitstag",
      "1. März",
      "1.Marz 1919",
      "33 Patrioten"
    ],
    "tkd": [
      "Sam-Il"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "3dan",
    "de": [
      "Nationalist",
      "Unabhängigkeitskämpfer",
      "Gandhi Koreas"
    ],
    "tkd": [
      "Ko-Dang"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "3dan",
    "de": [
      "Kommandeur",
      "Premier der Gogoryeo-Dynastie",
      "General Choe Yeong"
    ],
    "tkd": [
      "Choi-Yong"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "4dan",
    "de": [
      "König Se-Jong",
      "Hangul",
      "Koreanisches Alphabet"
    ],
    "tkd": [
      "Se-Jong"
    ],
    "cat": "Hyong Bedeutung"
  },
  {
    "id": "5dan",
    "de": [
      "Wiedervereinigung Koreas",
      "Vereinigung"
    ],
    "tkd": [
      "Tong-Il"
    ],
    "cat": "Hyong Bedeutung"
  }
].map(t => ({
    id: t.id,
    de: t.de,
    tkd: t.tkd,
    cat: t.cat,
    key: t.tkd[0] + '|' + t.cat,
  }));

  const RANKS = [
    '10kup','9kup','8kup','7kup','6kup','5kup','4kup','3kup','2kup','1kup',
    '1dan','2dan','3dan','4dan','5dan','6dan','7dan','8dan','9dan'
  ];

  const NUR_EIGENER_GUERTEL = false;

  const BELT_LEVELS = [
    { id: '10kup', name: 'Weiß', kupLabel: '10. Kup', color: '#F4F6FB', stripeColor: null, tier: 0 },
    { id: '9kup', name: 'Weiß-Gelb', kupLabel: '9. Kup', color: '#F4F6FB', stripeColor: '#F2B705', tier: 0 },
    { id: '8kup', name: 'Gelb', kupLabel: '8. Kup', color: '#F2B705', stripeColor: null, tier: 1 },
    { id: '7kup', name: 'Gelb-Grün', kupLabel: '7. Kup', color: '#F2B705', stripeColor: '#35A868', tier: 1 },
    { id: '6kup', name: 'Grün', kupLabel: '6. Kup', color: '#35A868', stripeColor: null, tier: 2 },
    { id: '5kup', name: 'Grün-Blau', kupLabel: '5. Kup', color: '#35A868', stripeColor: '#2F66D8', tier: 2 },
    { id: '4kup', name: 'Blau', kupLabel: '4. Kup', color: '#2F66D8', stripeColor: null, tier: 3 },
    { id: '3kup', name: 'Blau-Rot', kupLabel: '3. Kup', color: '#2F66D8', stripeColor: '#E03A32', tier: 3 },
    { id: '2kup', name: 'Rot', kupLabel: '2. Kup', color: '#E03A32', stripeColor: null, tier: 4 },
    { id: '1kup', name: 'Rot-Schwarz', kupLabel: '1. Kup', color: '#E03A32', stripeColor: '#2B2F3D', tier: 5 },
    { id: 'dan', name: 'Schwarz', kupLabel: '1.–9. Dan', color: '#2B2F3D', stripeColor: null, tier: 6 },
  ];

  const OLD_BELT_IDS = {
    w10: '10kup', w9: '9kup', y8: '8kup', o7: '7kup',
    g6: '6kup', g5: '5kup', b4: '4kup', b3: '3kup', r2: '2kup', r1: '1kup',
  };

  const SECTIONS = [
    { name: 'Grundlagen', categories: ['Kommandos', 'Dojang', 'Zahlen'] },
    { name: 'Grundtechniken', categories: ['Richtungen', 'Technikarten', 'Stellungen'] },
    { name: 'Angriff, Abwehr und Kicks', categories: ['Angriff', 'Abwehr', 'Kicks'] },
    { name: 'Hyong', categories: ['Hyong Bewegungen', 'Hyong Bedeutung'] },
  ];

  const UCOL = ['#58CC02', '#1CB0F6', '#CE82FF', '#FF9600', '#FF4B4B', '#00CD9C', '#FF86D0'];
  const LESSON_CHUNK = 6;
  const SIZES = [5, 10, 15, 20];
  const LEARN = [
    { id: 'mix', label: 'Gemischt' },
    { id: 'choice', label: 'Auswahl' },
    { id: 'type', label: 'Eintippen' },
  ];
  const SRS_DAYS = [0, 1, 2, 4, 8, 16];

  const CATS = [];
  for (const t of TERMS) {
    if (!CATS.includes(t.cat)) CATS.push(t.cat);
  }

  function rankOf(id) {
    const clean = String(id || '').toLowerCase().replace(/[\s.]/g, '');
    return RANKS.indexOf(clean);
  }

  function tierOf(t) {
    const r = rankOf(t.id);
    return r >= 0 ? r : 0;
  }

  function rankFor(beltId, dan) {
    if (beltId === 'dan') {
      const d = Math.max(1, Math.min(9, Number(dan) || 1));
      return rankOf(d + 'dan');
    }
    return Math.max(0, rankOf(beltId));
  }

  function fits(t, rank) {
    const tier = tierOf(t);
    return NUR_EIGENER_GUERTEL ? tier === rank : tier <= rank;
  }

  function avail(rank) {
    return TERMS.filter(t => fits(t, rank));
  }

  function availCat(cat, rank) {
    return avail(rank).filter(t => t.cat === cat);
  }

  function ownBelt(rank) {
    return TERMS.filter(t => tierOf(t) === rank);
  }

  function minTier(cat) {
    const list = TERMS.filter(t => t.cat === cat);
    if (!list.length) return 0;
    return Math.min(...list.map(tierOf));
  }

  function rankLabel(rank) {
    const id = RANKS[rank] || RANKS[0];
    const m = id.match(/^(\d+)/);
    const num = m ? parseInt(m[1], 10) : 10;
    return id.endsWith('dan') ? num + '. Dan' : num + '. Kup';
  }

  function beltById(id) {
    return BELT_LEVELS.find(b => b.id === id) || BELT_LEVELS[0];
  }

  function beltOfTier(rank) {
    const id = RANKS[rank] || RANKS[0];
    if (id.endsWith('dan')) return 'Schwarz (' + rankLabel(rank) + ')';
    const belt = beltById(id);
    return belt.name + ' (' + rankLabel(rank) + ')';
  }

  function beltName(id, dan) {
    const b = beltById(id);
    return b.id === 'dan' ? 'Schwarz (' + (dan || 1) + '. Dan)' : b.name;
  }

  function levelStart(lv) {
    const n = Math.max(0, lv - 1);
    return 150 * n * n + 200 * n;
  }

  function level(xp) {
    const safeXp = Math.max(0, xp || 0);
    let lv = 1;
    while (levelStart(lv + 1) <= safeXp) lv++;
    return lv;
  }

  function mastery(pool, game) {
    if (!pool.length) return 0;
    let mastered = 0;
    const map = (game && game.terms) || {};
    for (const t of pool) {
      const prog = map[t.key];
      if (prog && prog.box >= 3) mastered++;
    }
    return mastered / pool.length;
  }

  function masteredCount(g) {
    let c = 0;
    const map = (g && g.terms) || {};
    for (const k in map) {
      if (map[k] && map[k].box >= 3) c++;
    }
    return c;
  }

  function bestCategoryMasteryPct(g, rank) {
    let best = 0;
    for (const c of CATS) {
      const a = availCat(c, rank);
      if (a.length >= 3) {
        const pct = Math.round(mastery(a, g) * 100);
        if (pct > best) best = pct;
      }
    }
    return best;
  }

  const ACHIEVEMENTS = [
    {
      id: 'first', name: 'Erster Schritt', description: 'Erste Lektion abgeschlossen',
      icon: 'FIRST_STEP', accentColor: '#58CC02',
      progress: (g) => [Math.min(g.lessonCount, 1), 1],
      check: (g) => g.lessonCount >= 1,
    },
    {
      id: 'ok50', name: 'Treffsicher', description: '50 Fragen richtig beantwortet',
      icon: 'TARGET', accentColor: '#1CB0F6',
      progress: (g) => [Math.min(g.okCount, 50), 50],
      check: (g) => g.okCount >= 50,
    },
    {
      id: 'les10', name: 'Dauerläufer', description: '10 Lektionen geschafft',
      icon: 'MARATHON', accentColor: '#CE82FF',
      progress: (g) => [Math.min(g.lessonCount, 10), 10],
      check: (g) => g.lessonCount >= 10,
    },
    {
      id: 'str7', name: '7-Tage-Streak', description: 'Sieben Tage in Folge gelernt',
      icon: 'STREAK', accentColor: '#FF9600',
      progress: (g) => [Math.min(g.streak, 7), 7],
      check: (g) => g.streak >= 7,
    },
    {
      id: 'lv5', name: 'Aufsteiger', description: 'Level 5 erreicht',
      icon: 'LEVEL_UP', accentColor: '#FFC800',
      progress: (g) => [Math.min(level(g.xp), 5), 5],
      check: (g) => level(g.xp) >= 5,
    },
    {
      id: 'words25', name: 'Wortschatz', description: '25 Begriffe sicher gemeistert',
      icon: 'BOOK', accentColor: '#FF86D0',
      progress: (g) => [Math.min(masteredCount(g), 25), 25],
      check: (g) => masteredCount(g) >= 25,
    },
    {
      id: 'xp1000', name: 'Kraftpaket', description: '1.000 XP gesammelt',
      icon: 'MASTER_STAR', accentColor: '#FF4B4B',
      progress: (g) => [Math.min(g.xp, 1000), 1000],
      check: (g) => g.xp >= 1000,
    },
    {
      id: 'cat', name: 'Kategorie-Meister', description: 'Alle Begriffe einer Kategorie beherrscht',
      icon: 'CROWN', accentColor: '#00CD9C',
      progress: (g, rank) => [bestCategoryMasteryPct(g, rank), 100],
      check: (g, rank) => CATS.some(c => {
        const a = availCat(c, rank);
        return a.length >= 3 && mastery(a, g) === 1;
      }),
    },
  ];

  function frage(q) {
    const cat = q.term.cat;
    if (q.type === 'ORDER') return 'Bringe die Wörter in die richtige Reihenfolge';
    if (cat === 'Hyong Bewegungen') {
      return q.dirToDe
        ? 'Wie viele Bewegungen hat diese Hyong?'
        : 'Welche Hyong hat so viele Bewegungen?';
    }
    if (cat === 'Hyong Bedeutung') {
      return q.dirToDe
        ? 'Was bedeutet diese Hyong?'
        : 'Welche Hyong hat diese Bedeutung?';
    }
    if (q.type === 'CHOICE') {
      return q.dirToDe ? 'Was bedeutet das auf Deutsch?' : 'Wie heißt das im Taekwondo?';
    }
    return q.dirToDe ? 'Schreibe die deutsche Übersetzung' : 'Schreibe den Taekwondo-Begriff';
  }

  function nodeDone(node, game) {
    return ((game.nodesDone && game.nodesDone[node.id]) || 0) > 0 ||
      ((game.oldDone && game.oldDone[node.cat]) || 0) !== 0;
  }

  function isNodeUnlockedInUnit(unit, nodeIndex, game) {
    const node = unit.nodes[nodeIndex];
    if (!node || node.isLocked) return false;
    if (nodeIndex === 0) return true;
    return nodeDone(unit.nodes[nodeIndex - 1], game);
  }

  function isNodeUnlocked(plan, nodeId, game) {
    for (const sec of plan) {
      for (const unit of sec.units) {
        const idx = unit.nodes.findIndex(n => n.id === nodeId);
        if (idx >= 0) return isNodeUnlockedInUnit(unit, idx, game);
      }
    }
    return false;
  }

  function previousNodeInUnit(plan, nodeId) {
    for (const sec of plan) {
      for (const unit of sec.units) {
        const idx = unit.nodes.findIndex(n => n.id === nodeId);
        if (idx > 0) return unit.nodes[idx - 1];
      }
    }
    return null;
  }

  function buildPlan(rank) {
    let unitIdx = 0;
    const used = new Set();
    const secs = SECTIONS.map(s => {
      const filtered = s.categories.filter(c => CATS.includes(c));
      filtered.forEach(c => used.add(c));
      return { name: s.name, categories: filtered };
    });
    const rest = CATS.filter(c => !used.has(c));
    if (rest.length) secs.push({ name: 'Weitere Inhalte', categories: rest });

    return secs.filter(s => s.categories.length > 0).map((sec, sectionIdx) => {
      const units = sec.categories.map(cat => {
        const col = UCOL[unitIdx % UCOL.length];
        const num = ++unitIdx;
        const terms = TERMS
          .map((t, idx) => ({ t, idx }))
          .filter(x => x.t.cat === cat && fits(x.t, rank))
          .sort((a, b) => (tierOf(a.t) - tierOf(b.t)) || (a.idx - b.idx))
          .map(x => x.t);

        const nodes = [];
        let k = 0;
        while (k * LESSON_CHUNK < terms.length) {
          const chunk = terms.slice(k * LESSON_CHUNK, Math.min((k + 1) * LESSON_CHUNK, terms.length));
          nodes.push({
            id: cat + '#' + k,
            cat,
            terms: chunk,
            label: cat + ' ' + (k + 1),
            color: col,
            isTest: false,
            isLocked: false,
          });
          k++;
        }
        if (terms.length > 0) {
          nodes.push({
            id: cat + '#T',
            cat,
            terms,
            label: cat + ' – Einheitstest',
            color: col,
            isTest: true,
            isLocked: false,
          });
        } else {
          nodes.push({
            id: cat + '#L',
            cat,
            terms: [],
            label: cat,
            color: col,
            isTest: false,
            isLocked: true,
          });
        }
        return { cat, color: col, number: num, nodes, availableTerms: terms };
      });
      return { name: sec.name, index: sectionIdx, units };
    });
  }

  function flatNodes(plan) {
    const out = [];
    for (const s of plan) for (const u of s.units) for (const n of u.nodes) out.push(n);
    return out;
  }

  function nextNode(plan, game) {
    for (const sec of plan) {
      for (const unit of sec.units) {
        for (let idx = 0; idx < unit.nodes.length; idx++) {
          const node = unit.nodes[idx];
          if (isNodeUnlockedInUnit(unit, idx, game) && !nodeDone(node, game)) return node;
        }
      }
    }
    return null;
  }

  function nextNodeAfter(plan, completedCat, game) {
    if (completedCat) {
      for (const sec of plan) {
        const unit = sec.units.find(u => u.cat === completedCat);
        if (!unit) continue;
        for (let idx = 0; idx < unit.nodes.length; idx++) {
          const node = unit.nodes[idx];
          if (isNodeUnlockedInUnit(unit, idx, game) && !nodeDone(node, game)) return node;
        }
      }
    }
    return nextNode(plan, game);
  }

  global.TkdData = {
    TERMS, RANKS, NUR_EIGENER_GUERTEL, BELT_LEVELS, OLD_BELT_IDS,
    SECTIONS, UCOL, LESSON_CHUNK, SIZES, LEARN, SRS_DAYS, CATS, ACHIEVEMENTS,
    frage, rankOf, tierOf, rankFor, fits, avail, availCat, ownBelt, minTier,
    rankLabel, beltOfTier, beltById, beltName, levelStart, level, mastery,
    nodeDone, isNodeUnlockedInUnit, isNodeUnlocked, previousNodeInUnit,
    buildPlan, flatNodes, nextNode, nextNodeAfter,
  };
})(window);
