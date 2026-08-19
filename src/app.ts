const expType = document.getElementById("expense-type")! as HTMLSelectElement
const expDesc = document.getElementById("desc")! as HTMLInputElement
const expAmount = document.getElementById("amount")! as HTMLInputElement

const expBtn = document.querySelector(".add-expense-btn")! as HTMLButtonElement

const debitDiv = document.querySelector(".expense-debit-item-container")! as HTMLDivElement
const creditDiv = document.querySelector(".expense-credit-item-container")! as HTMLDivElement

const totalAmountDiv = document.querySelector(".total-expense-amount")! as HTMLDivElement

const expenseItems: Expense[] = []
let totalAmount: number = 0
let editId: number | null = null

class Expense {
    private static currentId: number = 0
    id: number = 0
    type: 'credit' | 'debit' = 'debit'
    description: string = ''
    amount: number = 0

    constructor(type: 'credit' | 'debit', desc: string, amount: number) {
        this.type = type
        this.description = desc
        this.amount = amount
        this.id = ++Expense.currentId
    }
}

expBtn.addEventListener('click', (e) => {
    e.preventDefault()
    let type: 'credit' | 'debit' = expType.value === 'credit' ? 'credit' : 'debit'
    let desc = expDesc.value
    let amount = +expAmount.value
    if (editId != null) {
        updateExpense(editId, type, desc, amount)
        editId = null
        resetForm()
    } else {
        const expense = new Expense(type, desc, amount)
        expenseItems.push(expense)
        resetForm()
    }

    displayExpenseItems()

    totalAmount = calculateTotal()
    showTotal()
})

function updateExpense(id: number, type : 'credit' | 'debit', desc: string, amount: number) {
    const exp = expenseItems.find(item => item.id === id)
    if(!exp) return

    exp.type = type
    exp.description = desc
    exp.amount = amount
}

function resetForm() {
    expType.value = ''
    expDesc.value = ''
    expAmount.value = ''
    expBtn.textContent = 'Add Expense'
}

function displayExpenseItems() {
    debitDiv.innerHTML = ''
    creditDiv.innerHTML = ''
    for (let i = 0; i < expenseItems.length; i++) {
        let expenseItem = expenseItems[i]
        let containerDiv = expenseItem?.type === 'credit' ? creditDiv : debitDiv

        let cssClass = expenseItem?.type === 'credit' ? 'credit-item' : 'debit-item'
        let template = `
            <div class="${cssClass}">
                <div class="exp-desc">${expenseItem?.description}</div>
                <div class="exp-amt">${expenseItem?.amount}</div>
                <div class="exp-actions">
                    <button class="delete-expense" data-id="${expenseItem?.id}">X</button>
                    <button class="edit-expense" data-id="${expenseItem?.id}">Edit</button>
                </div>
            </div>
        `

        containerDiv.insertAdjacentHTML("beforeend", template)
    }
}

function calculateTotal() {
    return expenseItems.reduce((total, exp) => {
        let amount = exp.amount
        if (exp.type === 'debit') {
            amount = -exp.amount
        }
        total += amount
        return total
    }, 0)
}

function showTotal() {
    totalAmountDiv.textContent = 'Aval. Balance : ' + totalAmount.toString()
}

document.body.addEventListener('click', (e) => {
    const target = e.target as HTMLElement

    if (target.classList.contains('delete-expense')) {
        const id = Number(target.dataset.id)
        deleteExpense(id)
    }

    if(target.classList.contains('edit-expense')) {
        const id = Number(target.dataset.id)
        loadExpenseToForm(id)
    }
})

function loadExpenseToForm(id: number) {
    const exp = expenseItems.find(item => item.id === id)
    if(!exp) return

    expType.value = exp.type
    expDesc.value = exp.description
    expAmount.value = exp.amount.toString()

    editId = id
    expBtn.textContent = "Update Expense"
}

function deleteExpense(id: number) {
    const exp: Expense = expenseItems.find(item => {
        return item.id == id
    }) as Expense

    let index: number = expenseItems.indexOf(exp)
    expenseItems.splice(index, 1)

    displayExpenseItems()

    updateBalance(exp)

    if(editId === id) {
        editId = null
        resetForm()
    }
}

function updateBalance(expense: Expense) {
    let amount = expense.amount
    if (expense.type === 'credit') {
        totalAmount -= amount
    } else {
        totalAmount += amount
    }

    showTotal()
}