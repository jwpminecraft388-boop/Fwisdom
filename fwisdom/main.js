let income;
let water;
let gas;
let lights;
let food;
let wi_if;
let phone;
let house;
let security;
let lawn;
let car;
let fuel;
let insurance;
let other;
let needs
let saving
let wants
let bills;
function roundToTwoDecimalPlaces(num){
  return Math.round(num * 100) / 100;
}
document.getElementById("button").onclick = function(){
    income = document.getElementById('income').value;
    income = Number(income);
    water = document.getElementById('water').value;
    water = Number(water);
    gas = document.getElementById('gas').value;
    gas = Number(gas);
    lights = document.getElementById('lights').value;
    lights = Number(lights);
    food = document.getElementById('food').value;
    food = Number(food);
    wi_if = document.getElementById('wi-fi').value;
    wi_if = Number(wi_if);
    phone = document.getElementById('phone').value;
    phone = Number(phone);
    house = document.getElementById('house').value;
    house = Number(house);
    security = document.getElementById('security').value;
    security = Number(security);
    lawn = document.getElementById('lawn').value;
    lawn = Number(lawn);
    car = document.getElementById('car').value;
    car = Number(car);
    fuel = document.getElementById('fuel').value;
    fuel = Number(fuel);
    insurance = document.getElementById('insurance').value;
    insurance = Number(insurance);
    other = document.getElementById('other').value;
    other = Number(other);
    bills = water+gas+lights+food+wi_if+phone+house+security+lawn+car+fuel+insurance+other;
    needs = income * 0.5;
    saving = income * 0.2;
    wants = income * 0.3;
    if (needs<bills){
        wants-=bills-needs;
        needs=bills
        if (wants<0){
            saving+=wants;
            wants=0;
            if (saving<0){
                if (needs>income){
                    needs='broke';
                    saving='broke';
                    wants='broke';
                }
            }
        }
    }
    if (needs>bills){
        let leftovers;
        leftovers=needs-bills;
        needs=bills;
        saving+=leftovers;
    }
    if (needs!=='broke'){
        needs=roundToTwoDecimalPlaces(needs);
        saving=roundToTwoDecimalPlaces(saving);
        wants=roundToTwoDecimalPlaces(wants);
    }
    document.getElementById('results').textContent='Results:';
    document.getElementById('needs').textContent=`Needs: ${needs}`;
    document.getElementById('saving').textContent=`Saving: ${saving}`;
    document.getElementById('wants').textContent=`Wants: ${wants}`;
    document.getElementById('reset').style.color='black';
    document.getElementById('reset').style.backgroundcolor='black';
    if (needs=="broke"){
        document.getElementById('Results').style.color='red';
    }
    else {
        document.getElementById('Results').style.color='black';
    }
}
document.getElementById('reset').onclick = function(){
    document.getElementById('results').textContent= '';
    document.getElementById('needs').textContent=``;
    document.getElementById('saving').textContent=``;
    document.getElementById('wants').textContent=``;
    document.getElementById('reset').style.color='#ede8d0';
    document.getElementById('reset').style.backgroundcolor= none;
    document.getElementById('Results').style.color='black'
}