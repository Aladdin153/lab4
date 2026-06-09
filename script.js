function checkProduct(checkId, selectId)
{
    let quantity = document.getElementById(selectId).value;

    if(quantity > 0)
    {
        document.getElementById(checkId).checked = true;
    }
    else
    {
        document.getElementById(checkId).checked = false;
    }
}

function calculate()
{

let sum = 0;
let count = 0;

if(document.getElementById("t1").checked)
{
    
let q = Number(document.getElementById("q1").value);
sum = sum + q * 340;
count = count + q;
}

if(document.getElementById("t2").checked)
{
let q = Number(document.getElementById("q2").value);
sum = sum + q * 780;
count = count + q;
}

if(document.getElementById("t3").checked)
{
let q = Number(document.getElementById("q3").value);
sum = sum + q * 120;
count = count + q;
}

if(document.getElementById("t4").checked)
{
let q = Number(document.getElementById("q4").value);
sum = sum + q * 450;
count = count + q;
}

if(document.getElementById("t5").checked)
{
let q = Number(document.getElementById("q5").value);
sum = sum + q * 230;
count = count + q;
}

let discount = 0;

if(count > 30)
{
discount = sum * 0.2;
}

let deliveryCost = 0;

if(document.getElementById("delivery").checked)
{
deliveryCost = (sum - discount) * 0.05;
}

let total = sum - discount + deliveryCost;

document.getElementById("sum").innerHTML = sum;
document.getElementById("discount").innerHTML = discount;
document.getElementById("deliveryCost").innerHTML = deliveryCost;
document.getElementById("total").innerHTML = total;

}

