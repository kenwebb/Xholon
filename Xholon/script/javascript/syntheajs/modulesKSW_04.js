/**
 * Ken Webb
 * 16 July 2024
 * modulesKSW_04.js
 * JavaScript functional programming version of my Synthea modulesKSW_04 Falls module and submodules.
 */

// ######################################################################################
// version 04 - this works
/*
TODO
 - OK add more basic attributes of the patient (see Synthea .txt records)
 - OK do version of screening as implemented in Synthea fall_risk_screening.json
 - OK be able to add multiple patient records, each with its own name and data
 - OK be able to generate unique names, birthdates
  - https://1000randomnames.com/
 - pass in the type of group, and which pipeline(s) to use
 */

(() => {
const firstNamesM = [
"Julio","Harley","Ari","Wes","Davian","Murphy","Atlas","Shawn","Prince","Lucian",
"Aries","Braylen","Jared","Onyx","Jesse","Jorge","Adriel","Cayden","Kylo","Kyle","Tomas",
"Kenneth","Avi","Kian","Cason","Guillermo","Jaxen","Juan","Nicolas","Brennan","Ryker",
"Dax","Kenji","Deandre","Anderson","William","Hank","Bronson","Lucian","Mordechai",
"Solomon","Iker","Gary","Alberto","Aiden","Angel","Tony","Zechariah","Henrik","Jose"
];

const firstNamesF = [
"Blaire","Amanda","Melody","Emmy","Dylan","Genevieve","Fernanda","Christina","Marilyn","Ariya",
"Bianca","Violeta","Lorelei","Allison","Arabella","Adaline","Holly","Khalani","Genevieve","Kaia",
"Mikaela","Hadassah","Jaylah","Gracelyn","Elianna","Alison","Adele","Anaya","Madalyn","Malaya",
"Lylah","Arielle","Alison","Nyomi","Keilani","Saige","Cadence","Raya","Oakley","Laylani","Aliya",
"Gwen","Brynleigh","Lillian","Ellen","Kennedi","Tessa","Scarlette","Bellamy","Milana"
];

const lastNames = [
"Brock","Blake","Barr","Bell","Chang","Andrade","Rollins","Person","Good","Hunt",
"Schmitt","Petersen","Nichols","Randall","Webster","Bruce","Molina","Flowers","Meza",
"Moss","Dunlap","Gould","Frank","Patton","Miles","Richardson","Rocha","Pierce",
"Vazquez","Rojas","Li","Hammond","Owens","Ashley","Harvey","Hunt","Adkins","Acosta",
"Joseph","Murillo","Baxter","Rubio","Wheeler","Beasley","Blevins","Stanley","Roman",
"Klein","Atkins","Curry","Hebert","Cuevas","Terrell","Fletcher","Washington",
"Middleton","Pierce","Hensley","Barajas","Houston","Vargas","Norris","Valencia",
"Curry","Costa","Cherry","Winters","Barajas","Newman","Clayton","Jones","Garrison",
"Hampton","Frye","Michael","Fuller","Meza","Odom","Richmond","Boyle","Barber",
"McIntosh","Dawson","Landry","Calhoun","Rivera","Arroyo","Sexton","White","Hartman",
"Ramos","Garrett","Kirby","Hickman","Lynn","O’Donnell","Herring","Koch","Sanders","Lucero"
];

const genLastname = () => lastNames[Math.floor(Math.random() * lastNames.length)];
const genFirstnameF = () => firstNamesF[Math.floor(Math.random() * firstNamesF.length)];
const genFirstnameM = () => firstNamesM[Math.floor(Math.random() * firstNamesM.length)];
const genFirstname = (gender) => gender === "F" ? genFirstnameF() : genFirstnameM();
const genNameSuffix = () => Math.floor(Math.random() * 1000).toString().padStart(3, "0"); // 000 - 999

const genGender = () => Math.random() > 0.5 ? "M" : "F";

// https://stackoverflow.com/questions/25582882/javascript-math-random-normal-distribution-gaussian-bell-curve#36481059
// Standard Normal variate using Box-Muller transform.
const gaussianRandom = (mean=0, stdev=1) => {
    const u = 1 - Math.random(); // Converting [0,1) to (0,1]
    const v = Math.random();
    const z = Math.sqrt( -2.0 * Math.log( u ) ) * Math.cos( 2.0 * Math.PI * v );
    // Transform to the desired mean and standard deviation:
    return z * stdev + mean;
}

// testing
//var result = gaussianRandom(50, 30);
//console.log(result);

// store all patient records
const patientarr = [];

// count all patient states
const patientcounts = {
  initial: 0,
  screening: 0,
  awareness: 0,
  prevention: 0,
  strength: 0,
  fall: 0,
  brokenBones: 0,
  emergency: 0,
  nofall: 0,
  terminal: 0
}

const fallrisk = (patientRecord) => {
  
  const compose = (...fns) => x => fns.reduceRight((y, f) => f(y), x);
  const pipe = (...fns) => x => fns.reduce((y, f) => f(y), x);
  
  // pass in an array
  const pipearr = (fnsarr) => x => fnsarr.reduce((y, f) => f(y), x);
  
  const rnum = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  
  const initial = (prec) => {patientcounts.initial++; prec.statepath.push(">initial>"); return prec;}
  const terminal = (prec) => {patientcounts.terminal++; prec.statepath.push(">terminal>"); return prec;}
  
  const screening = (prec) => {
    prec.statepath.push(">screening"); 
    const states = "Initial,Wait-a-Year,My-Attribute,Encounter,Record-My-Attribute,End-Encounter,Terminal".split(",");
    //const kswA = rnum(10, 20); // make it a random decimal number in the range 10 - 20
    //prec["kswA"] = kswA;
    prec["screening"] = {codes: [ // Encounter
      {
        system: "LOINC",
        code: "567890",
        display: "LOINC Code Screening 567890"
      }
    ]} // end Encounter
    patientcounts.screening++;
    prec.statepath.push("screening>");
    return prec;
  }
  
  // from built-in Synthea fall_risk_screening.json (FRS) module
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
    prec.statepath.push(">awareness");
    prec["awareness"] = {codes: [ // Encounter
      {
        system: "LOINC",
        code: "567891",
        display: "LOINC Code Awareness 567891"
      }
    ]} // end Encounter
    patientcounts.awareness++;
    prec.statepath.push("awareness>");
    return prec;
  }
  
  // from  .../ModulesKSW_04/falls_01/awareness.json ???
  const awareness_04 = (prec) => {
    prec.statepath.push(">awareness");
    //if (prec.fall_risk_screening_score < 25) {
    //  return prec;
    //}
    prec.willingnessToExercise = Math.round(gaussianRandom(50, 30)); // SetAttribute
    prec["awareness"] = {codes: [ // Encounter
      {
        system: "LOINC",
        code: "567891",
        display: "LOINC Code Awareness 567891"
      }
    ]} // end Encounter
    patientcounts.awareness++;
    prec.statepath.push("awareness>");
    return prec;
  }
  
  const prevention = (prec) => {
    prec.statepath.push(">prevention");
    prec["prevention"] = {codes: [ // Encounter
      {
        system: "LOINC",
        code: "567892",
        display: "LOINC Code Prevention 567892"
      }
    ]} // end Encounter
    patientcounts.prevention++;
    prec.statepath.push("prevention>");
    return prec;
  }
  
  const prevention_04 = (prec) => {
    prec.statepath.push(">prevention");
    if (prec.willingnessToExercise >= 80) { // Guard
      prec.strengthval = Math.round(gaussianRandom(50, 10)); // SetAttribute
      prec["prevention"] = {codes: [ // Encounter
        {
          system: "LOINC",
          code: "567892",
          display: "LOINC Code Prevention 567892"
        }
      ]}// end Encounter
      patientcounts.prevention++;
    } // end Guard
    prec.statepath.push("prevention>");
    return prec;
  }
  
  const strength = (prec) => {
    prec.statepath.push(">strength");
    prec["strength"] = {codes: [
      {
        system: "LOINC",
        code: "567893",
        display: "LOINC Code Strength 567893"
      }
    ]}
    patientcounts.strength++;
    prec.statepath.push("strength>");
    return prec;
  }
  
  const strength_04 = (prec) => {
    prec.statepath.push(">strength");
    if (prec.strengthval >= 45 ) { // Guard
      prec["strength"] = {codes: [ // Encounter
        {
          system: "LOINC",
          code: "567893",
          display: "LOINC Code Strength 567893"
        }
      ]} // end Encounter
      patientcounts.strength++;
    }
    prec.statepath.push("strength>");
    return prec;
  }
  
  const fall = (prec) => {
    prec.statepath.push(">fall");
    prec["fall"] = {codes: [ // Encounter
      {
        system: "LOINC",
        code: "567894",
        display: "LOINC Code Fall 567894"
      }
    ]} // end Encounter
    patientcounts.fall++;
    prec.statepath.push("fall>");
    return prec;
  }
  
  const brokenBones = (prec) => {
    prec.statepath.push(">brokenBones");
    prec["brokenBones"] = {codes: [ // Encounter
      {
        system: "LOINC",
        code: "567895",
        display: "LOINC Code BrokenBones 567895"
      }
    ]} // end Encounter
    patientcounts.brokenBones++;
    prec.statepath.push("brokenBones>");
    return prec;
  }
  
  const emergency = (prec) => {
    prec.statepath.push(">emergency");
    prec.emergency = {codes: [ // Encounter
      {
        system: "LOINC",
        code: "567896",
        display: "LOINC Code Emergency 567896"
      }
    ]} // end Encounter
    patientcounts.emergency++;
    prec.statepath.push("emergency>");
    return prec;
  }
  
  const nofall = (prec) => {
    prec.statepath.push(">nofall");
    prec.nofall = {codes: [ // Encounter
      {
        system: "LOINC",
        code: "567897",
        display: "LOINC Code Emergency 567897"
      }
    ]} // end Encounter
    patientcounts.nofall++;
    prec.statepath.push("nofall>");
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
  
  const fallChooser = (prec) => {
    prec.statepath.push(">fallChooser");
    if ((prec.willingnessToExercise >= 80) && (prec.strengthval >= 45)) {
      if (prec.strengthval >= 50) {
        pipearr(subpipeNoFall)(prec);
      }
      //else if (prec.strengthval) {
      else {
        pipearr(subpipeFall)(prec);
      }
    }
    // else strengthval is undefined
    prec.statepath.push("fallChooser>");
    return prec;
  }
  
  //pipe(screeningFRS, screening, awareness_04, prevention_04, strength_04, fall, brokenBones, emergency, chooser, logg)(patientRecord); // OK
  //pipe(screening, awareness_04, prevention_04, strength_04, fall, brokenBones, emergency)(patientRecord); // OK
    
  // use arrays with pipe - YES this works
  const pipeline01 = [initial,screening,awareness_04,prevention_04,strength_04,fall,brokenBones,emergency,terminal];
  const pipeline02 = [initial,screening,awareness,prevention,strength,fall,brokenBones,emergency,terminal]; // should be same count for each state; control group
  //pipearr(pipeline02)(patientRecord);
  // results:
  // {"screening": 1000,"awareness": 1000,"prevention": 1000,"strength": 1000,"fall": 1000,"brokenBones": 1000,"emergency": 1000,"nofall": 0}
  
  // add two sub-pipes (A) nofall (B) fall, brokenBones, emergency
  const subpipeNoFall = [nofall,terminal];
  const subpipeFall = [fall,brokenBones,emergency,terminal];
  const pipeline03 = [initial, screening,awareness_04,prevention_04,strength_04,fallChooser]; // experimental group
  pipearr(pipeline03)(patientRecord);
  // results:
  // {"screening": 1000,"awareness": 1000,"prevention": 144,"strength": 108,"fall": 23,"brokenBones": 23,"emergency": 23,"nofall": 85}
  // {"screening": 1000,"awareness": 1000,"prevention": 173,"strength": 120,"fall": 34,"brokenBones": 34,"emergency": 34,"nofall": 86}
  
  patientarr.push(patientRecord);
}

const group = (str) => `${str} group`

for (var j = 0; j < 1000; j++) {
  var gender = genGender();
  fallrisk(JSON.parse(`{"name": "${genFirstname(gender)}${genNameSuffix()} ${genLastname()}${genNameSuffix()}", "birthdate": "13 June 1951", "date": "14 July 2024", "age": 73, "gender": "${gender}", "race": "martian", "city": "Ottawa", "province": "ON", "statepath": []}`));
}
console.log(group("experimental")); // "control" "experimental"
console.log(patientarr);
console.log(patientcounts);

// end version 04
})()

