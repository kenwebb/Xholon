/**
 * Ken Webb
 * 11 Nov 2024
 * Generally acknowledged facts about Climate Change.
 * 
 * sources:
 * https://en.wikipedia.org/wiki/Solar_irradiance
 * https://en.wikipedia.org/wiki/Earth%27s_energy_budget
 */

const speedOfLight = 300000; // km/s

const sec = 1;
const min = 60 * sec; // secs
const hour = 60 * min; // mins
const day = 24 * hour; // hours

const meter = 1;
const km = 1000 * meter;

const lightMinsSunEarth = 8; // approx
const distSunEarth = speedOfLight * min * lightMinsSunEarth;

const influxPerSqM = 1367; // ? watts per square meter

// greenhouse gases
const ghg = {
  h20: 1, // water vapor
  ch4: 2, // methane
  co2: 3  // carbon dioxide
}

