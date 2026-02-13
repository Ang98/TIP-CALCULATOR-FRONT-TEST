
const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const customTipInput = document.getElementById('custom-tip');
const tipButtons = document.querySelectorAll('.card__select-btn');
const tipAmountDisplay = document.getElementById('tip-per-person');
const totalAmountDisplay = document.getElementById('total-per-person');
const resetBtn = document.getElementById('reset-btn');
const peopleError = document.getElementById('people-error');
const peopleContainer = document.getElementById('people-container');


let billValue = 0;
let tipValue = 0;
let peopleValue = 0;


const calculateResults = (bill, tip, people) => {
    if (people <= 0) return { tipAmount: 0, total: 0 };
    
    const totalTip = bill * tip;
    const tipPerPerson = totalTip / people;
    const totalPerPerson = (bill + totalTip) / people;
    
    return {
        tipAmount: tipPerPerson.toFixed(2),
        total: totalPerPerson.toFixed(2)
    };
};


const updateUI = () => {
    const { tipAmount, total } = calculateResults(billValue, tipValue, peopleValue);
    
    tipAmountDisplay.textContent = tipAmount;
    totalAmountDisplay.textContent = total;
    
    
    resetBtn.disabled = (billValue === 0 && tipValue === 0 && peopleValue === 0);
};


billInput.addEventListener('input', (e) => {
    billValue = parseFloat(e.target.value) || 0;
    updateUI();
});


tipButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        
        tipButtons.forEach(b => b.classList.remove('active'));
        customTipInput.value = '';
        
        e.target.classList.add('active');
        tipValue = parseFloat(e.target.dataset.percent) / 100;
        updateUI();
    });
});


customTipInput.addEventListener('input', (e) => {
    tipButtons.forEach(b => b.classList.remove('active'));
    tipValue = (parseFloat(e.target.value) / 100) || 0;
    updateUI();
});


peopleInput.addEventListener('input', (e) => {
    peopleValue = parseInt(e.target.value) || 0;
    
    if (peopleValue <= 0 && e.target.value !== "") {
        peopleError.style.display = 'block';
        peopleContainer.classList.add('error');
    } else {
        peopleError.style.display = 'none';
        peopleContainer.classList.remove('error');
    }
    updateUI();
});


resetBtn.addEventListener('click', () => {
    billValue = 0;
    tipValue = 0;
    peopleValue = 0;
    
    billInput.value = '';
    peopleInput.value = '';
    customTipInput.value = '';
    tipButtons.forEach(b => b.classList.remove('active'));
    
    updateUI();
});