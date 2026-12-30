/**
 * Scrape my PiShop wish list.
 * Ken Webb
 * Feb 5, 2022
 * https://www.pishop.ca/wishlist.php?......
 */

(() => {
  const allarr = []
  const wishlist = document.querySelector("ul.productBlockContainer")
  const items = Array.from(wishlist.querySelectorAll("li"))
  const itemdetails = items.map((item, index) => ""
    + index
    + " "
    + item.querySelector("article > div.right-block > h4 > a").textContent
    + " | "
    + item.querySelector("article > div.right-block > div > span").textContent)
  console.log(itemdetails)
})
()

/*
[
  "0 Female to Female Jumper Cable x 40 (20cm) | $3.45",
  "1 Mini 170 Tie Points Breadboard | $2.95",
  "2 Male to Male Jumper Cable x 40 (20cm) | $2.95",
  "3 Male to Female Jumper Cable x 40 (20cm) | $2.95",
  "4 Arduino Compatible Digital Temperature Sensor Module | $5.95",
  "5 PL2303 USB to RS232 TTL Converter Cable Module | $4.95",
  "6 Assembled Pi T-Cobbler Plus - GPIO Breakout for A+/B+/Pi2/Pi3/Pi4/Zero | $9.95",
  "7 Uno R3 Rev3 Development Compatible Board | $14.95",
  "8 Colorful Square Tactile Button Switch Assortment - 15 pack | $7.45",
  "9 10K Precision Epoxy Thermistor - 3950 NTC | $5.95",
  "10 25 Tie-Points Solderless Breadboards (Pack of 6) with Baseplate | $2.95",
  "11 Adafruit Perma-Proto HAT for Pi Mini Kit - No EEPROM | $6.45",
  "12 GPIO Header for Raspberry Pi - 2x20 Female Header | $1.95",
  "13 GPIO Stacking Header for Pi - Extra-long 2x20 Pins | $2.95",
  "14 AM2302 (wired DHT22) temperature-humidity sensor | $14.95",
  "15 Hakko FX-888D Digital Soldering Station | $139.95",
  "16 MCP3008 - 8-Channel 10-Bit ADC With SPI Interface | $3.95",
  "17 PLATO #170 Flush Cutter for Rebuildable Atomizers | $4.95",
  "18 Raspberry Pi Sense HAT with Orientation, Pressure, Humidity and Temperature Sensors | $39.95",
  "19 Break-away 0.1\" 36-pin strip male header (10 pieces) | $6.95",
  "20 DHT22 AM2302 Digital Temperature Humidity Sensor for Arduino | $10.95",
  "21 Fine tip curved tweezers - ESD safe - 120mm | $5.95",
  "22 Adafruit HUZZAH ESP8266 Breakout | $13.95",
  "23 5x7cm DIY Prototype Paper PCB | $0.95",
  "24 USB 2.0 and Ethernet Hub - 3 USB Ports and 1 Ethernet | $17.95",
  "25 40 Pin GPIO Connector Header | $1.95",
  "26 Tactile Switch Buttons (12mm square, 6mm tall) x 10 pack | $3.45",
  "27 DS3231 Real Time Clock Module for Raspberry Pi | $9.95",
  "28 Break Away Header - Straight 40-Pin | $1.95",
  "29 Break-away 0.1\" 2x20-pin Strip Dual Male Header | $0.95",
  "30 WIFI Transceiver Wireless Module | $7.95",
  "31 Arduino Uno Clear Case | $4.95",
  "32 ESP8266 SMT Module - ESP-12S | $8.95",
  "33 Mini Black HAT Hack3r | $16.95",
  "34 Adafruit HUZZAH32 - ESP32 Feather Board (pre-soldered) | $33.94",
  "35 0.1\" 2x20-pin Strip Right Angle Female Header | $2.94",
  "36 Enviro for Raspberry Pi – Enviro + Air Quality | $68.95",
  "37 Enviro for Raspberry Pi | $39.95",
  "38 Adafruit HUZZAH32 – ESP32 Feather Board | $25.95",
  "39 140 Piece Solid Wire Set For Solderless Breadboard | $4.95",
  "40 DC-DC 12V to 3.3V 5V 12V Power Module Multi Output Voltage Conversion | $1.95",
  "41 USB to TTL 4-pin Wire | $11.95",
  "42 Industrial USB TO TTL Converter, Original FT232RL, Multi Protection & Systems Support | $8.95",
  "43 Raspberry Pi Pico | $5.25",
  "44 Raspberry Pi Pico Header Set | $2.45",
  "45 Waveshare Sensors Pack | $53.95",
  "46 1.3inch OLED Display Module for Raspberry Pi Pico, 64×128, SPI/I2C | $12.95",
  "47 2.23inch OLED Display Module for Raspberry Pi Pico, 128×32, SPI/I2C | $19.95",
  "48 0.91 Inch White OLED Display Module I2C Interface  | $5.95"
]
*/

