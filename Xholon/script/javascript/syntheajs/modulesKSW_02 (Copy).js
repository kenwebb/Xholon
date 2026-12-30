/**
 * Ken Webb
 * 14 July 2024
 * modulesKSW_02.js
 * JavaScript functional programming version of my Synthea modulesKSW_02 Falls module and submodules.
 */

// ######################################################################################
// version 1 - this works
/*
TODO
 - OK add more basic attributes of the patient (see Synthea .txt records)
 - OK do version of screening as implemented in Synthea fall_risk_screening.json
 - be able to add multiple patient records, each with its own name and data
 - be able to generate unique names, birthdates
  - https://1000randomnames.com/
 - add stuff from ModulesKSW_03 and _04 as options
  - new modulesKSW_04.js file 

 */
 
var firstNamesM = [
  "Julio",
  "Harley",
  "Ari",
  "Wes",
  "Davian",
  "Murphy",
  "Atlas",
  "Shawn",
  "Prince",
  "Lucian",
  "Aries",
  "Braylen",
  "Jared",
  "Onyx",
  "Jesse",
  "Jorge",
  "Adriel",
  "Cayden",
  "Kylo",
  "Kyle",
  "Tomas",
  "Kenneth",
  "Avi",
  "Kian",
  "Cason",
  "Guillermo",
  "Jaxen",
  "Juan",
  "Nicolas",
  "Brennan",
  "Ryker",
  "Dax",
  "Kenji",
  "Deandre",
  "Anderson",
  "William",
  "Hank",
  "Bronson",
  "Lucian",
  "Mordechai",
  "Solomon",
  "Iker",
  "Gary",
  "Alberto",
  "Aiden",
  "Angel",
  "Tony",
  "Zechariah",
  "Henrik",
  "Jose"
];

var firstNamesF = [
  "Blaire",
  "Amanda",
  "Melody",
  "Emmy",
  "Dylan",
  "Genevieve",
  "Fernanda",
  "Christina",
  "Marilyn",
  "Ariya",
  "Bianca",
  "Violeta",
  "Lorelei",
  "Allison",
  "Arabella",
  "Adaline",
  "Holly",
  "Khalani",
  "Genevieve",
  "Kaia",
  "Mikaela",
  "Hadassah",
  "Jaylah",
  "Gracelyn",
  "Elianna",
  "Alison",
  "Adele",
  "Anaya",
  "Madalyn",
  "Malaya",
  "Lylah",
  "Arielle",
  "Alison",
  "Nyomi",
  "Keilani",
  "Saige",
  "Cadence",
  "Raya",
  "Oakley",
  "Laylani",
  "Aliya",
  "Gwen",
  "Brynleigh",
  "Lillian",
  "Ellen",
  "Kennedi",
  "Tessa",
  "Scarlette",
  "Bellamy",
  "Milana"
];

var lastNames = [
  "Brock",
  "Blake",
  "Barr",
  "Bell",
  "Chang",
  "Andrade",
  "Rollins",
  "Person",
  "Good",
  "Hunt",
  "Schmitt",
  "Petersen",
  "Nichols",
  "Randall",
  "Webster",
  "Bruce",
  "Molina",
  "Flowers",
  "Meza",
  "Moss",
  "Dunlap",
  "Gould",
  "Frank",
  "Patton",
  "Miles",
  "Richardson",
  "Rocha",
  "Pierce",
  "Vazquez",
  "Rojas",
  "Li",
  "Hammond",
  "Owens",
  "Ashley",
  "Harvey",
  "Hunt",
  "Adkins",
  "Acosta",
  "Joseph",
  "Murillo",
  "Baxter",
  "Rubio",
  "Wheeler",
  "Beasley",
  "Blevins",
  "Stanley",
  "Roman",
  "Klein",
  "Atkins",
  "Curry",
  "Hebert",
  "Cuevas",
  "Terrell",
  "Fletcher",
  "Washington",
  "Middleton",
  "Pierce",
  "Hensley",
  "Barajas",
  "Houston",
  "Vargas",
  "Norris",
  "Valencia",
  "Curry",
  "Costa",
  "Cherry",
  "Winters",
  "Barajas",
  "Newman",
  "Clayton",
  "Jones",
  "Garrison",
  "Hampton",
  "Frye",
  "Michael",
  "Fuller",
  "Meza",
  "Odom",
  "Richmond",
  "Boyle",
  "Barber",
  "McIntosh",
  "Dawson",
  "Landry",
  "Calhoun",
  "Rivera",
  "Arroyo",
  "Sexton",
  "White",
  "Hartman",
  "Ramos",
  "Garrett",
  "Kirby",
  "Hickman",
  "Lynn",
  "O’Donnell",
  "Herring",
  "Koch",
  "Sanders",
  "Lucero"
];

var genLastname = () => lastNames[Math.floor(Math.random() * lastNames.length)];

var genFirstnameF = () => firstNamesF[Math.floor(Math.random() * firstNamesF.length)];

var genFirstnameM = () => firstNamesM[Math.floor(Math.random() * firstNamesM.length)];

var genFirstname = () => Math.random() > 0.5 ? genFirstnameF() : genFirstnameM();

((patientRecord) => {
  
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x);
  const pipe = (...fns) => x => fns.reduce((y, f) => f(y), x);
  
  const rnum = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  
  const screening = (prec) => {
    const states = "Initial,Wait-a-Year,My-Attribute,Encounter,Record-My-Attribute,End-Encounter,Terminal".split(",");
    const kswA = rnum(10, 20); // make it a random decimal number in the range 10 - 20
    prec["kswA"] = kswA;
    prec["screening"] = {codes: [
      {
        system: "LOINC",
        code: "567890",
        display: "LOINC Code Screening 567890"
      }
    ]}
    return prec;
  }
  
  const screeningFRS = (prec) => {
    const states = "Initial,Check-Eligibility,Conduct-Full-Screening,Determine-Fall-Risk,Low-Fall-Risk-Score,Moderate-Fall-Risk-Score,High-Fall-Risk-Score,Low-Fall-Risk-Code,Moderate-Fall-Risk-Code,High-Fall-Risk-Code,Morse-Fall-Scale,Terminal".split(",");
    const score = Math.random();
    prec.fall_risk_screening_score = score >= 0.66 ? rnum(0,24) : score >= 0.33 ? rnum(25,45) : rnum(50,125);
    const code = `{"value_code": {"system": "LOINC", "code": "${score >= 0.66 ? "LA13040-3" : score >= 0.33 ? "LA13039-5" : "LA13038-7"}"}}`;
    prec.fall_risk_screening_code = JSON.parse(code);
    // also add a DiagnosticReport - Morse Fall Scale ?
    return prec;
  }
  
  const awareness = (prec) => {
    //console.log("awareness");
    prec["awareness"] = {codes: [
      {
        system: "LOINC",
        code: "567891",
        display: "LOINC Code Screening 567891"
      }
    ]}
    return prec;
  }
  
  // from  .../ModulesKSW_04/falls_01/awareness.json
  const awareness_04 = (prec) => {
    if (prec.fall_risk_screening_score < 25) {
      return prec;
    }
    prec["awareness"] = {codes: [
      {
        system: "LOINC",
        code: "567891",
        display: "LOINC Code Screening 567891"
      }
    ]}
    return prec;
  }
  
  const prevention = (prec) => {
    //console.log("prevention");
    prec["prevention"] = {codes: [
      {
        system: "LOINC",
        code: "567892",
        display: "LOINC Code Screening 567892"
      }
    ]}
    return prec;
  }
  
  const strength = (prec) => {
    //console.log("strength");
    prec["strength"] = {codes: [
      {
        system: "LOINC",
        code: "567893",
        display: "LOINC Code Screening 567893"
      }
    ]}
    return prec;
  }
  
  const fall = (prec) => {
    //console.log("fall");
    prec["fall"] = {codes: [
      {
        system: "LOINC",
        code: "567894",
        display: "LOINC Code Screening 567894"
      }
    ]}
    return prec;
  }
  
  const brokenBones = (prec) => {
    //console.log("brokenBones");
    prec["brokenBones"] = {codes: [
      {
        system: "LOINC",
        code: "567895",
        display: "LOINC Code Screening 567895"
      }
    ]}
    return prec;
  }
  
  const emergency = (prec) => {
    //console.log("emergency");
    prec.emergency = {codes: [
      {
        system: "LOINC",
        code: "567896",
        display: "LOINC Code Screening 567896"
      }
    ]}
    return prec;
  }
  
  const logg = (prec) => {
    console.log(prec);
    return prec;
  }
  
  // test use of conditional paths
  const one = (prec) => {prec.one = {un: 111}; return prec;}
  const two = (prec) => {prec.two = {deux: 222}; return prec;}
  const three = (prec) => {prec.three = {trois: 333}; return prec;}
  const four = (prec) => {prec.four = {quatre: 444}; return prec;}
  const path01 = (prec) => {pipe(one, two)(prec);}
  const path02 = (prec) => {pipe(three, four)(prec);}
  const chooser = (prec) => {
    if (Math.random() > 0.5) {
      path01(prec);
    }
    else {
      path02(prec);
    }
    return prec;
  }
  
  pipe(screeningFRS, screening, awareness, prevention, strength, fall, brokenBones, emergency, chooser, logg)(patientRecord);
  
})(JSON.parse(`{"name": "${genFirstname()}123 ${genLastname()}456", "birthdate": "13 June 1951", "date": "14 July 2024", "age": 29, "gender": "M", "race": "martian", "city": "Ottawa", "province": "ON"}`))
// end version 2

