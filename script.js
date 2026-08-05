/*=====================================================
    REAL ESTATE PROFESSIONAL CALCULATORS
=====================================================*/

/*=====================================
    TAB SWITCHING
=====================================*/

const tabs = document.querySelectorAll(".tab");
const sections = document.querySelectorAll(".section");

tabs.forEach(tab => {

    tab.addEventListener("click", () => {

        tabs.forEach(btn => btn.classList.remove("active"));
        sections.forEach(section => section.classList.remove("active"));

        tab.classList.add("active");

        document
            .getElementById(tab.dataset.tab)
            .classList.add("active");

    });

});

/*=====================================
    INPUT FORMAT
=====================================*/

const numberInputs = document.querySelectorAll(".number-input");

numberInputs.forEach(input => {

    input.addEventListener("input", () => {

        formatInput(input);

    });

});

function formatInput(input){

    let value = input.value
        .replace(/,/g,"")
        .replace(/[^0-9.]/g,"");

    let parts = value.split(".");

    parts[0] = parts[0].replace(

        /\B(?=(\d{3})+(?!\d))/g,

        ","

    );

    input.value = parts.join(".");

}

/*=====================================
    HELPERS
=====================================*/

function getNumber(id){

    return parseFloat(

        document
        .getElementById(id)
        .value
        .replace(/,/g,"")

    ) || 0;

}

function money(value){

    return value.toLocaleString(

        "en-US",

        {

            minimumFractionDigits:2,
            maximumFractionDigits:2

        }

    );

}

function showResult(id, html){

    const box = document.getElementById(id);

    box.style.display = "block";

    box.innerHTML = html;

}

/*=====================================
    ROI CALCULATOR
=====================================*/

document
.getElementById("roiBtn")
.addEventListener("click", calculateROI);

function calculateROI(){

    const price = getNumber("roiPrice");
    const other = getNumber("roiOtherCharges");
    const rent = getNumber("roiRent");
    const size = getNumber("roiSize");
    const service = getNumber("roiServiceRate");

    const annualService = size * service;

    const investment = price + other;

    const netProfit = rent - annualService;

    const roi = (netProfit / investment) * 100;

    showResult(

        "roiResult",

`
<strong>Entered Values</strong>

<br><br>

Property Price:
${money(price)} AED

<br>

Other Charges:
${money(other)} AED

<br>

Expected Rent:
${money(rent)} AED

<br>

Unit Size:
${money(size)} SQFT

<br>

Service Charge:
${money(service)} AED / SQFT

<br><br>

<strong>Results</strong>

<br><br>

Annual Service Charge:
${money(annualService)} AED

<br>

Net Profit:
${money(netProfit)} AED

<br>

Total Investment:
${money(investment)} AED

<br>

ROI:

${money(roi)}%

`

    );

}

/*=====================================
    EXPECTED RENT
=====================================*/

document
.getElementById("rentBtn")
.addEventListener("click", calculateRent);

function calculateRent(){

    const price = getNumber("rentPrice");

    const other = getNumber("rentOtherCharges");

    const roi = getNumber("rentROI");

    const size = getNumber("rentSize");

    const service = getNumber("rentServiceRate");

    const annualService = size * service;

    const expectedRent =
        (roi / 100) *
        (price + other + annualService);

    showResult(

        "rentResult",

`
<strong>Entered Values</strong>

<br><br>

Property Price:
${money(price)} AED

<br>

Other Charges:
${money(other)} AED

<br>

ROI:
${money(roi)}%

<br>

Unit Size:
${money(size)} SQFT

<br>

Service Charge:
${money(service)} AED / SQFT

<br><br>

<strong>Results</strong>

<br><br>

Annual Service Charge:
${money(annualService)} AED

<br>

Expected Rent:

${money(expectedRent)} AED

`

    );

}

/*=====================================
    PRICE BREAKDOWN
=====================================*/

document
.getElementById("breakdownBtn")
.addEventListener("click", calculateBreakdown);

function calculateBreakdown(){

    const selling = getNumber("breakSellingPrice");
    const original = getNumber("breakOriginalPrice");
    const paidPercent = getNumber("breakPaidPercent");
    const adminFee = getNumber("breakAdminFee");
    const noc = getNumber("breakNOC");
    const lpc = getNumber("breakLPC");
    const upcomingPercent = getNumber("breakUpcomingPercent");

    const premium = selling - original;

    const paidAmount =
        (paidPercent / 100) * original;

    const transferFee =
        selling * 0.02;

    const commissionVAT =
        transferFee * 1.05;

    const extraCharges =
        transferFee +
        adminFee +
        noc +
        lpc +
        commissionVAT;

    const payOwner =
        premium + paidAmount;

    const payDeveloper =
        original - paidAmount;

    const upcomingPayment =
        (upcomingPercent / 100) * original;

    const total =
        payOwner +
        payDeveloper +
        extraCharges +
        upcomingPayment;

    showResult(

        "breakdownResult",

`
<strong>Entered Values</strong>

<br><br>

Selling Price:
${money(selling)} AED

<br>

Original Price:
${money(original)} AED

<br>

Paid:
${money(paidPercent)}%

<br>

Admin Fee:
${money(adminFee)} AED

<br>

NOC Fee:
${money(noc)} AED

<br>

Late Payment Charges:
${money(lpc)} AED

<br>

Upcoming Payments:
${money(upcomingPercent)}%

<br><br>

<strong>Results</strong>

<br><br>

Premium:
${money(premium)} AED

<br>

Paid Amount:
${money(paidAmount)} AED

<br>

ADM / ADGM Fee:
${money(transferFee)} AED

<br>

Commission + VAT:
${money(commissionVAT)} AED

<br>

Extra Charges:
${money(extraCharges)} AED

<br>

Pay to Owner:
${money(payOwner)} AED

<br>

Pay to Developer:
${money(payDeveloper)} AED

<br>

Upcoming Payment:
${money(upcomingPayment)} AED

<br>

<strong>Total Required:</strong>

${money(total)} AED

`

    );

}

/*=====================================
    ENTER KEY SUPPORT
=====================================*/

document.querySelectorAll(".number-input").forEach(input => {

    input.addEventListener("keydown", function(e){

        if(e.key !== "Enter") return;

        const active = document.querySelector(".section.active");

        if(active.id === "roi")
            calculateROI();

        if(active.id === "rent")
            calculateRent();

        if(active.id === "breakdown")
            calculateBreakdown();

    });

});

/*=====================================
    AUTOFOCUS FIRST INPUT
=====================================*/

window.addEventListener("load", () => {

    document
        .querySelector(".section.active .number-input")
        .focus();

});

/*=====================================
    AUTOFOCUS WHEN CHANGING TABS
=====================================*/

tabs.forEach(tab=>{

    tab.addEventListener("click",()=>{

        setTimeout(()=>{

            const input=document.querySelector(".section.active .number-input");

            if(input){

                input.focus();

            }

        },100);

    });

});

function resetSection(sectionId){

    const section = document.getElementById(sectionId);

    section.querySelectorAll("input").forEach(input=>{

        input.value="";

    });

    const result = section.querySelector(".result");

    if(result){

        result.style.display="none";
        result.innerHTML="";

    }

    const firstInput = section.querySelector("input");

    if(firstInput){

        firstInput.focus();

    }

}

document.getElementById("resetROI")
.addEventListener("click",()=>resetSection("roi"));

document.getElementById("resetRent")
.addEventListener("click",()=>resetSection("rent"));

document.getElementById("resetBreakdown")
.addEventListener("click",()=>resetSection("breakdown"));

/*=====================================
    END OF FILE
=====================================*/