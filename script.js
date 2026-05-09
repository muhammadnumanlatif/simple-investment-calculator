const plotData = [
    { size: 5, price: 645000, monthly: 15000, discount: 0.02, discountValue: 12900, final: 632100 },
    { size: 10, price: 1290000, monthly: 30000, discount: 0.025, discountValue: 32250, final: 1257750 },
    { size: 20, price: 2580000, monthly: 60000, discount: 0.03, discountValue: 77400, final: 2502600 },
    { size: 40, price: 5160000, monthly: 120000, discount: 0.035, discountValue: 180600, final: 4979400 },
    { size: 80, price: 10320000, monthly: 240000, discount: 0.04, discountValue: 412800, final: 9907200 },
    { size: 160, price: 20640000, monthly: 480000, discount: 0.045, discountValue: 928800, final: 19711200 },
    { size: 320, price: 41280000, monthly: 960000, discount: 0.05, discountValue: 2064000, final: 39216000 }
];

let currentPlan = 'installment';

const slider = document.getElementById('plot-slider');
const plotValue = document.getElementById('plot-value');
const totalPrice = document.getElementById('total-price');
const monthlyPayment = document.getElementById('monthly-payment');
const discountValue = document.getElementById('discount-value');
const finalPrice = document.getElementById('final-price');
const planTitle = document.getElementById('plan-title');
const installmentDetails = document.getElementById('installment-details');
const cashDetails = document.getElementById('cash-details');
const explainerText = document.getElementById('explainer-text');

function updateDisplay() {
    const data = plotData[slider.value];
    plotValue.innerText = data.size;
    totalPrice.innerText = `PKR ${data.price.toLocaleString()}`;
    
    if (currentPlan === 'installment') {
        monthlyPayment.innerText = `PKR ${data.monthly.toLocaleString()}`;
        explainerText.innerHTML = `<strong>12-Year-Old Explanation:</strong> It's like a piggy bank. You put a small amount in every month for 43 months, and then the whole land is yours!`;
    } else {
        discountValue.innerText = `PKR ${data.discountValue.toLocaleString()} (${(data.discount * 100).toFixed(1)}%)`;
        finalPrice.innerText = `PKR ${data.final.toLocaleString()}`;
        explainerText.innerHTML = `<strong>12-Year-Old Explanation:</strong> If you pay all at once, the farm owner gives you a "Thank You" gift by making the price much lower!`;
    }
}

function setPlan(plan) {
    currentPlan = plan;
    const btns = document.querySelectorAll('.toggle-btn');
    btns.forEach(btn => btn.classList.remove('active'));
    
    if (plan === 'installment') {
        btns[0].classList.add('active');
        planTitle.innerText = "Monthly Payment Plan";
        installmentDetails.style.display = 'block';
        cashDetails.style.display = 'none';
    } else {
        btns[1].classList.add('active');
        planTitle.innerText = "Instant Cash Discount Plan";
        installmentDetails.style.display = 'none';
        cashDetails.style.display = 'block';
    }
    updateDisplay();
}

slider.oninput = updateDisplay;

// Countdown Timer
function updateCountdown() {
    const now = new Date().getTime();
    // Setting a fake deadline 3 days from now for demonstration
    const deadline = new Date().getTime() + (3 * 24 * 60 * 60 * 1000);
    
    function tick() {
        const current = new Date().getTime();
        const diff = deadline - current;
        
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        
        document.getElementById('days').innerText = d.toString().padStart(2, '0');
        document.getElementById('hours').innerText = h.toString().padStart(2, '0');
        document.getElementById('mins').innerText = m.toString().padStart(2, '0');
        document.getElementById('secs').innerText = s.toString().padStart(2, '0');
    }
    
    setInterval(tick, 1000);
    tick();
}

updateCountdown();
updateDisplay();
