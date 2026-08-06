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

        <div class="result-section">

            <h4>🏠 Property Details</h4>

            <div class="result-row">
                <span>Property Price</span>
                <strong>${money(price)} AED</strong>
            </div>

            <div class="result-row">
                <span>Other Charges</span>
                <strong>${money(other)} AED</strong>
            </div>

            <div class="result-row">
                <span>Expected Rent</span>
                <strong>${money(rent)} AED</strong>
            </div>

            <div class="result-row">
                <span>Unit Size</span>
                <strong>${money(size)} SQFT</strong>
            </div>

            <div class="result-row">
                <span>Service Charge</span>
                <strong>${money(service)} AED / SQFT</strong>
            </div>

        </div>

        <div class="result-section">

            <h4>📊 Investment Analysis</h4>

            <div class="result-row">
                <span>Annual Service Charge</span>
                <strong>${money(annualService)} AED</strong>
            </div>

            <div class="result-row">
                <span>Net Profit</span>
                <strong>${money(netProfit)} AED</strong>
            </div>

            <div class="result-row">
                <span>Total Investment</span>
                <strong>${money(investment)} AED</strong>
            </div>

        </div>

        <div class="result-total-box">

            <h4>ROI</h4>

            <div class="result-total">
                ${roi}%
            </div>

        </div>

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

        <div class="result-section">

            <h4>🏠 Property Details</h4>

            <div class="result-row">
                <span>Property Price</span>
                <strong>${money(price)} AED</strong>
            </div>

            <div class="result-row">
                <span>Other Charges</span>
                <strong>${money(other)} AED</strong>
            </div>

            <div class="result-row">
                <span>ROI</span>
                <strong>${roi}%</strong>
            </div>

            <div class="result-row">
                <span>Unit Size</span>
                <strong>${money(size)} SQFT</strong>
            </div>

            <div class="result-row">
                <span>Service Charge</span>
                <strong>${money(service)} AED / SQFT</strong>
            </div>

        </div>

        <div class="result-section">

            <h4>📊 Rental Analysis</h4>

            <div class="result-row">
                <span>Annual Service Charge</span>
                <strong>${money(annualService)} AED</strong>
            </div>

            <div class="result-row">
                <span>Expected Annual Rent</span>
                <strong>${money(expectedRent)} AED</strong>
            </div>

        </div>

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

        <div class="result-section">

            <h4>📋 Transaction Details</h4>

            <div class="result-row">
                <span>Selling Price</span>
                <strong>${money(selling)} AED</strong>
            </div>

            <div class="result-row">
                <span>Original Price</span>
                <strong>${money(original)} AED</strong>
            </div>

            <div class="result-row">
                <span>Paid Percentage</span>
                <strong>${paidPercent}%</strong>
            </div>

            <div class="result-row">
                <span>Upcoming Payments</span>
                <strong>${upcomingPercent}%</strong>
            </div>

        </div>

        <div class="result-section">

            <h4>💰 Fees & Charges</h4>

            <div class="result-row">
                <span>Admin Fee</span>
                <strong>${money(adminFee)} AED</strong>
            </div>

            <div class="result-row">
                <span>NOC Fee</span>
                <strong>${money(noc)} AED</strong>
            </div>

            <div class="result-row">
                <span>ADM / ADGM Fee</span>
                <strong>${money(transferFee)} AED</strong>
            </div>

            <div class="result-row">
                <span>Commission + VAT</span>
                <strong>${money(commissionVAT)} AED</strong>
            </div>

            <div class="result-row">
                <span>Late Payment Charges</span>
                <strong>${money(lpc)} AED</strong>
            </div>


        </div>

        <div class="result-section">

            <h4>🏠 Payment Breakdown</h4>

            <div class="result-row">
                <span>Premium</span>
                <strong>${money(premium)} AED</strong>
            </div>

            <div class="result-row">
                <span>Pay to Owner</span>
                <strong>${money(payOwner)} AED</strong>
            </div>

            <div class="result-row">
                <span>Pay to Developer</span>
                <strong>${money(payDeveloper)} AED</strong>
            </div>

            <div class="result-row">
                <span>Upcoming Payment</span>
                <strong>${money(upcomingPayment)} AED</strong>
            </div>

            <div class="result-row">
                <span>Total Extra Charges</span>
                <strong>${money(extraCharges)} AED</strong>
            </div>

        </div>

        <div class="result-total-box">

            <h4>Total Required</h4>

            <div class="result-total">
                ${money(total)} AED
            </div>

        </div>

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
