const expType = document.getElementById("expense-type")! as HTMLSelectElement
const expDesc = document.getElementById("desc")! as HTMLInputElement
const expAmount = document.getElementById("amount")! as HTMLInputElement

const expAddBtn = document.querySelector(".add-expense-btn")! as HTMLButtonElement

class Expense {
    private static currentId : number = 0
    id: number = 0
    type: 'credit' | 'debit' = 'debit'
    description: string = ''
    amount: number = 0

    constructor(type: 'credit' | 'debit', desc: string, amount : number) {
        this.type = type
        this.description = desc
        this.amount = amount
        this.id = ++Expense.currentId
    }
}

expAddBtn.addEventListener('click', (event) => {
    event.preventDefault()
    let type : 'credit' | 'debit' = expType.value === 'credit' ? 'credit' : 'debit'
    let desc : string = expDesc.value
    let amount : number = +expAmount.value
    const expense = new Expense(type, desc, amount)
    console.log(expense)
})