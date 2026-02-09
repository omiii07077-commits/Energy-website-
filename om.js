function calculateEnergy() {
  let name = document.getElementById("name").value;
  let watt = document.getElementById("watt").value;
  let hours = document.getElementById("hours").value;
  let days = document.getElementById("days").value;

  let energy = (watt * hours * days) / 1000; // kWh
  let cost = energy * 6; // ₹6 per unit

  document.getElementById("result").innerHTML =
    "Appliance: " + name + "<br>" +
    "Energy Used: " + energy.toFixed(2) + " kWh<br>" +
    "Cost: ₹" + cost.toFixed(2);
}