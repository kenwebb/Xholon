var names = `Blaire Brock
Julio Blake
Amanda Barr
Harley Bell
Melody Chang
Ari Andrade
Emmy Rollins
Wes Person
Dylan Good
Davian Hunt
Genevieve Schmitt
Murphy Petersen
Fernanda Nichols
Atlas Randall
Christina Webster
Shawn Bruce
Marilyn Molina
Prince Flowers
Ariya Meza
Lucian Moss
Bianca Dunlap
Aries Gould
Violeta Frank
Braylen Patton
Lorelei Miles
Jared Richardson
Allison Rocha
Onyx Pierce
Arabella Vazquez
Jesse Rojas
Adaline Li
Jorge Hammond
Holly Owens
Adriel Ashley
Khalani Harvey
Cayden Hunt
Genevieve Adkins
Kylo Acosta
Kaia Joseph
Kyle Murillo
Mikaela Baxter
Tomas Rubio
Hadassah Wheeler
Kenneth Beasley
Jaylah Blevins
Avi Stanley
Gracelyn Roman
Kian Klein
Elianna Atkins
Cason Curry
Alison Hebert
Guillermo Cuevas
Adele Terrell
Jaxen Fletcher
Anaya Washington
Juan Middleton
Madalyn Pierce
Nicolas Hensley
Malaya Barajas
Brennan Houston
Lylah Vargas
Ryker Norris
Arielle Valencia
Dax Curry
Alison Costa
Kenji Cherry
Nyomi Winters
Deandre Barajas
Keilani Newman
Anderson Clayton
Saige Jones
William Garrison
Cadence Hampton
Hank Frye
Raya Michael
Bronson Fuller
Oakley Meza
Lucian Odom
Laylani Richmond
Mordechai Boyle
Aliya Barber
Solomon McIntosh
Gwen Dawson
Iker Landry
Brynleigh Calhoun
Gary Rivera
Lillian Arroyo
Alberto Sexton
Ellen White
Aiden Hartman
Kennedi Ramos
Angel Garrett
Tessa Kirby
Tony Hickman
Scarlette Lynn
Zechariah O’Donnell
Bellamy Herring
Henrik Koch
Milana Sanders
Jose Lucero`

var namearr = names.split("\n");
console.log(namearr[0]);
var firstNamesM = [];
var firstNamesF = [];
var lastnames = [];
for (var i = 0; i < namearr.length; i++) {
  var firstlast = namearr[i].split(" ");
  var firstname = firstlast[0];
  var lastname = firstlast[1];
  lastnames.push(lastname);
  if (i % 2 == 0) {
    firstNamesF.push(firstlast[0]);
  }
  else {
    firstNamesM.push(firstlast[0]);
  }
}

console.log(lastnames);

