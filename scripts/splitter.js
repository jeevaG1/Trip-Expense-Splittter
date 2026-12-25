import { addExpense, expenses, getExpense, resetStorage,balanceSheet,getBalance, balanceCalc, getSetteled, removeExpense } from "./data/expense.js";
import { formatName, members } from "./data/members.js";

if (members.length < 2) {
  window.location.href = "index.html";
}

let selectHTML = '<option value="" disabled selected>Paid By</option>';

members.forEach((name) => {
    selectHTML += `<option value="${name}">${name}</option>`;    
});

document.getElementById('payer-select').innerHTML = selectHTML;

let checkBoxHTML = '';

members.forEach((names) => {
    checkBoxHTML += 
    `<label>
        <input type="checkbox" name="splitBetween" value="${names}" checked>
        ${names}
    </label>`;
});

document.getElementById('split-checkboxes').innerHTML = checkBoxHTML;

const form = document.getElementById('expense-form');
const formError = document.getElementById('form-error');

form.addEventListener('submit',(event) => {
    event.preventDefault();
    formError.hidden = true;


    const formData = new FormData(form);

    const data = Object.fromEntries(formData.entries());
    data.item = formatName(data.item);

    data.amount = Math.round(Number(data.amount) * 100);

    data.splitBetween = formData.getAll('splitBetween');

    if(data.splitBetween.length === 0){
        formError.innerText = 'Select atleast one box';
        formError.hidden = false;
        return;
    }

    addExpense(data);
    renderPage();
    form.reset();
});

document.getElementById('edit-members-btn').addEventListener('click',() => {
    window.location.href = 'index.html';    
});


document.getElementById('reset-btn')
    .addEventListener('click',() => {
        resetStorage();
        renderPage();
    }); 

document.getElementById('export-pdf-btn').addEventListener('click', () => {
  window.print();
});

document.getElementById('expense-list').addEventListener('click', (event) => {
    const index = event.target.dataset.index;
    if(index !== undefined){
        removeExpense(index);
        renderPage();
    }
    
});


function renderPage(){
    balanceCalc();    

    document.getElementById('expense-list').innerHTML = getExpense();

    document.getElementById('balance-list').innerHTML = getBalance();

    document.getElementById('settlement-list').innerHTML = getSetteled();

    const totalPaise = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    document.getElementById('total-spend').textContent = `Total: ₹${(totalPaise / 100).toFixed(2)}`;

}

renderPage();
