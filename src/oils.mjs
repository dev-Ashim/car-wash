// ISOIL range, from the ISOIL product brochure.
// Each product: [photo in assets/oil, name, grade, specification, packs]. Delete a line to take a product off the site.
const L = 'L';
export const oils = [
  ['bike', 'Bike & scooter oils', [
    ['energy', 'Energy 4T', 'SAE 20W40', 'API SJ, JASO MA2', '0.9, 1, 50, 55, 210', L],
    ['advanced', 'Advanced 4T', 'SAE 20W40', 'API SL, JASO MA2', '0.9, 1, 50, 55, 210', L],
    ['max-red', 'Max 4T Red', 'SAE 20W40', 'API SM, JASO MA2', '0.9, 1, 50, 55, 210', L],
    ['max-gold', 'Max 4T Gold', 'SAE 20W40', 'API SM, JASO MA2', '0.9, 1, 50, 55, 210', L],
    ['speedplus', 'Speed Plus 4T', 'SAE 20W40', 'API SN+, JASO MA2', '0.9, 1, 50, 55, 210', L],
    ['evo', 'Evo 4T', 'SAE 20W50', 'API SN, JASO MA2', '0.9, 1, 50, 55, 210', L],
    ['synthmax', 'Synthmax 4T', 'SAE 10W30', 'API SN, JASO MA2', '0.6, 0.7, 0.8, 0.9, 1, 50, 55, 210', L],
    ['ultrasynth', 'Ultrasynth 4T', 'SAE 10W30', 'API SL, JASO MA2', '0.8, 0.9, 1, 50, 55, 210', L],
    ['powermax', 'Powermax 4T', 'SAE 5W30', 'API SN, JASO MA2', '0.6, 0.7, 0.8, 0.9, 1, 50, 55, 210', L],
    ['synthetic-10w40', 'Fully Synthetic', 'SAE 10W40', 'API SN Plus, JASO MA2', '0.9, 1, 1.2, 50, 55, 210', L],
    ['fort', 'Fort', 'SAE 15W50', 'API SN, JASO MA2', '1, 2.5, 50, 55, 210', L],
  ]],
  ['car', 'Car oils', [
    ['neo', 'Neo Petrol / CNG', 'SAE 20W50', 'API SN/CF', '0.5, 1, 1.5, 2, 2.5, 3, 3.5, 5, 50, 55, 210', L],
    ['supreme', 'Supreme', 'SAE 5W30', 'API SN/CI-4, semi synthetic. Petrol, diesel, CNG & LPG', '1, 3, 3.5, 5, 50, 55, 210', L],
    ['synthmex', 'Synthmex', 'SAE 5W30', 'API SN/CI-4, fully synthetic. Petrol, diesel, CNG & LPG', '1, 3, 3.5, 5, 50, 55, 210', L],
    ['racing', 'Racing', 'SAE 5W40', 'API SN Plus/CI-4, synthetic. Petrol, diesel, CNG & LPG', '1, 3, 3.5, 5, 50, 55, 210', L],
  ]],
  ['diesel', 'Diesel, tractor & pump set oils', [
    ['ultra', 'Ultra', 'SAE 15W40', 'API CF-4, diesel engine oil', '0.5, 1, 2, 2.5, 3, 3.5, 5, 7.5, 8.5, 10, 15, 20, 50, 55, 210', L],
    ['turbo', 'Turbo', 'SAE 15W40', 'API CH-4, diesel engine oil', '0.5, 1, 2, 2.5, 3, 3.5, 5, 7.5, 8.5, 10, 15, 20, 50, 55, 210', L],
    ['turbo-hdde', 'Turbo HDDE', 'SAE 15W40', 'CF-4, CH-4, CI-4, CI-4 Plus, CK-4', '0.5, 1, 3, 3.5, 5, 7.5, 10, 20, 26, 50, 55, 210', L],
    ['trac', 'Trac Extreme', 'SAE 20W40', 'API CF-4 & CH-4, tractor engine oil', '0.5, 1, 2, 2.5, 3, 5, 7.5, 8.5, 10, 15, 20, 50, 55, 210', L],
    ['wetbrake', 'Wet Brake Oil', 'UTTO', 'Universal tractor transmission oil', '1, 5, 10, 15, 20, 26, 50, 55, 210', L],
    ['pumpset', 'Pump Set Oil', 'SAE 20W40', 'API SF', '1.5, 3, 3.5, 5, 10, 15, 20, 50, 55, 210', L],
  ]],
  ['gear', 'Gear, transmission & hydraulic oils', [
    ['gear-75w90', 'Ultra Gear', 'EP 75W90', 'API GL-5', '1, 2.5, 5, 10, 20, 26, 50, 55, 210', L],
    ['gear-80w90', 'Ultra Gear', 'EP 80W90', 'API GL-5', '1, 5, 7, 10, 20, 26, 50, 55, 210', L],
    ['gear-85w140', 'Ultra Gear', 'EP 85W140', 'API GL-5', '1, 5, 10, 12, 20, 26, 50, 55, 210', L],
    ['gear-90', 'Ultra Gear', 'EP 90', 'API GL-4', '1, 5, 10, 15, 20, 50, 55, 210', L],
    ['gear-140', 'Ultra Gear', 'EP 140', 'API GL-4', '0.5, 1, 5, 10, 20, 26, 55, 210', L],
    ['atf', 'ATF TQ', 'Transmission fluid', 'Also for power steering', '0.5, 1, 5, 10, 15, 17, 20, 50, 55, 210', L],
    ['hydraulic', 'Hydraulic', 'AW / HLP 32, 46, 68', 'Hydraulic oil', '5, 10, 15, 20, 26, 50, 55, 210', L],
  ]],
  ['coolant', 'Coolant & grease', [
    ['coolant-rtu', 'Coolant RTU', 'Ready to use', 'Premium long life', '1, 3, 5, 10, 15, 20, 50, 55, 210', L],
    ['coolant-14', 'Coolant 1:4', 'Concentrate', 'Premium long life', '1, 3, 5, 10, 15, 20, 50, 55, 210', L],
    ['grease-ap3', 'AP3 Grease', 'NLGI 3', 'Premium quality, high performance', '0.5, 1, 2, 3, 5, 7, 10, 18, 180', 'kg'],
    ['grease-mp3', 'MP3 Grease', 'NLGI 3', 'Premium quality, high performance', '0.5, 1, 2, 3, 5, 7, 10, 18, 180', 'kg'],
    ['grease-longlife', 'Long Life Grease', 'NLGI 3', 'Premium quality, high performance', '0.5, 1, 2, 3, 5, 7, 10, 18, 180', 'kg'],
  ]],
];
export const industrial = [
  ['Industrial oils', L, [
    ['Hydrotech 32/46/68', 'Hydraulic oil', '1, 5, 10, 20, 26, 50, 55, 210'],
    ['Hydrotech HLP 32/46/68', 'DIN 51524 Part 2 HLP', '1, 5, 10, 20, 26, 50, 55, 210'],
    ['TH 46', 'VHVI hydraulic oil for Tata Hitachi', '5, 26, 50, 55, 210'],
    ['C4 SAE 30', 'Allison C4 SAE 30', '5, 26, 50, 55, 210'],
    ['Ultra 10W', 'Allison C4 SAE 10', '10, 20, 26, 50, 55, 210'],
    ['Cutting Oil', 'Water soluble cutting oil', '10, 20, 26, 50, 55, 210'],
    ['Waylube 68', 'Waylube oil', '5, 20, 26, 50, 55, 210'],
    ['Industrial Gear Oil 150, 220, 320, 460', 'Gear oil', '5, 10, 20, 26, 50, 55, 210'],
  ]],
  ['Speciality greases', 'kg', [
    ['EP 2, EP 0, EP 00, EP 000', 'EP NLGI 2, 0, 00, 000', '1, 5, 18, 180'],
    ['HT 500, HT 700', 'High temperature grease', '0.5, 1, 5, 18, 180'],
    ['Ultra 220', 'Blue 220 high performance grease', '1, 5, 18, 180'],
    ['Cupex B', 'Copper grease', '1, 5, 18, 180'],
    ['SVG', 'Silicone grease', '0.5, 1, 5, 18, 180'],
  ]],
];
