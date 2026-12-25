 import { members } from "./members.js"; 
 export let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

 export let balanceSheet = JSON.parse(localStorage.getItem('balanceSheet')) || {};

export function saveToStorage(name,expenses){
    localStorage.setItem(`${name}`,JSON.stringify(expenses));
}

export function resetStorage(){
    localStorage.removeItem('expenses');
    localStorage.removeItem('balanceSheet');
    expenses = [];
    balanceSheet = {};
}

export function removeExpense(index) {
  expenses.splice(index, 1);
  saveToStorage('expenses', expenses);
  balanceCalc();
}

export function addExpense(data){
    expenses.push(data);
    saveToStorage('expenses',expenses);     
}

export function balanceCalc(){
    balanceSheet = {};
    members.forEach((name) => {
        balanceSheet[name] = 0;
    });
    expenses.forEach((expense) => {
        if(balanceSheet[expense.payer] !== undefined){
            balanceSheet[expense.payer] += (expense.amount);
        }

        const activeSplit = expense.splitBetween.filter((m) => balanceSheet[m] !== undefined);
        if (activeSplit.length === 0) return;
        
        const share = Math.floor(expense.amount / activeSplit.length);
        const remainder = expense.amount % activeSplit.length;

        activeSplit.forEach((mem, index) => {
        const extraPaisa = index < remainder ? 1 : 0;
        balanceSheet[mem] -= (share + extraPaisa);
        });      
    });
    saveToStorage('balanceSheet',balanceSheet);
}


export function getExpense(){
    if (expenses.length === 0) {
        return '<li><span>No expenses added yet.</span></li>';
    }
    let expenseHTML = "";
    expenses.forEach((expense,index) => {
        expenseHTML += `<li>
        <div>
            <strong>${expense.item}</strong>
            <small style="display: block; color var(--muted);">
                Paid by ${expense.payer} &bull; Split: ${expense.splitBetween.join(', ')}
            </small>
        </div>
        <div style="display: flex; align-items: center; gap: 0.6rem">
            <span>&#8377;${(Math.round(expense.amount)/100).toFixed(2)}</span>
            <button type="button" class="btn btn-ghost" data-index="${index}" style="padding: 0.2rem 0.55rem;">&times;</button>
        </div>        
    </li>`;    
    });

    return expenseHTML;
}

export function getBalance(){
    let balanceHTML = "";
    Object.keys(balanceSheet).forEach((ele) => {
        const amo = balanceSheet[ele];
        let colorClass = "";
        if(amo > 0){
            colorClass = "amount-pos";
        }
        else if(amo < 0){
            colorClass = "amount-neg";
        }
        balanceHTML += `<li>
            <span>${ele}</span>
            <span class="${colorClass}">₹${(Math.round(amo)/100).toFixed(2)}</span>
        </li>`
    });

    return balanceHTML;
}



export function getSetteled(){    
    let giver = [];
    let getter = [];

    Object.keys(balanceSheet).forEach((elem) => {
        const amount = balanceSheet[elem];
        if(amount > 0){
            getter.push({name: elem, amount: amount});
        }
        else if(amount < 0){
            giver.push({name: elem, amount: Math.abs(amount)});
        }
    });
    
    giver.sort((a,b) => b.amount-a.amount);
    getter.sort((a,b) => b.amount-a.amount);
    
    let settleHTML ="";
    
    let i = 0;
    let j = 0;
    
    while(i < giver.length && j < getter.length){
        const tranfer = Math.min(giver[i].amount,getter[j].amount);
        
        settleHTML += `<li>
            <span>${giver[i].name} pays ${getter[j].name}</span>
            <span>₹${(Math.round(tranfer)/100).toFixed(2)}</span>
        </li>`
    
        giver[i].amount -= tranfer;
        getter[j].amount -= tranfer;
    
        if(giver[i].amount === 0) i++;
        if(getter[j].amount === 0) j++;
    }
    
    if(settleHTML === ""){
        settleHTML = "<li><span>Everyone is settled up!</span></li>"
    }


    return settleHTML;
}




