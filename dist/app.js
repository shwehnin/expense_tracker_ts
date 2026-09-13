const expType = document.getElementById("expense-type");
const expDesc = document.getElementById("desc");
const expAmount = document.getElementById("amount");
const expAddBtn = document.querySelector(".add-expense-btn");
class Expense {
    static currentId = 0;
    id = 0;
    type = 'debit';
    description = '';
    amount = 0;
    constructor(type, desc, amount) {
        this.type = type;
        this.description = desc;
        this.amount = amount;
        this.id = ++Expense.currentId;
    }
}
expAddBtn.addEventListener('click', (event) => {
    event.preventDefault();
    let type = expType.value === 'credit' ? 'credit' : 'debit';
    let desc = expDesc.value;
    let amount = +expAmount.value;
    const expense = new Expense(type, desc, amount);
    console.log(expense);
});
export {};
