/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const input = document.getElementById("input-number")
const btnConvert = document.getElementById("convert-btn")
const length = document.getElementById("length")
const volume = document.getElementById("volume")
const mass = document.getElementById("mass")

btnConvert.addEventListener("click", function(){
    let number = Number(input.value)
    let meter2feet = number * 3.281
    let feet2meter = number / 3.281
    length.innerHTML = `${number} meters = ${meter2feet.toFixed(2)} feet | ${number} feet =  ${feet2meter.toFixed(2)} meters`
    let liter2gallon = number * 0.264
    let gallon = number / 0.264
    volume.innerHTML = `${number} liters = ${liter2gallon.toFixed(2)} gallons | ${number} gallons =  ${gallon.toFixed(2)} liters`
    let kilo2pound = number * 2.204
    let poundtokilo = number / 2.204
    mass.innerHTML = `${number} kilos = ${kilo2pound.toFixed(2)} pounds | ${number} pounds =  ${poundtokilo.toFixed(2)} kilos`
})
