const API_URL = "http://127.0.0.1:8000/expenses";
let allExpenses = []; // Variable global para guardar los gastos en memoria

// 1. Cargar datos desde la API
async function loadExpenses() {
    const res = await fetch(API_URL);
    allExpenses = await res.json(); // Guardamos una copia de los datos
    renderExpenses(allExpenses);    // Mandamos a dibujarlos en pantalla
}

// 2. Dibujar los gastos en el HTML y calcular el total
function renderExpenses(expensesToRender) {
    const list = document.getElementById('expenseList');
    const totalSpan = document.getElementById('totalAmount');
    
    list.innerHTML = "";
    let total = 0;

    expensesToRender.forEach(expense => {
        total += expense.amount;
        
        list.innerHTML += `
            <li>
                <div>
                    <strong>${expense.description}</strong> 
                    <small style="display:block; color:var(--text-muted); font-size:0.8rem;">
                        ${expense.category}
                    </small>
                </div>
                <div>
                    <span style="font-weight:bold; margin-right:15px;">$${expense.amount.toFixed(2)}</span>
                    <button onclick="deleteExpense(${expense.id})">Eliminar</button>
                </div>
            </li>`;
    });

    totalSpan.innerText = `$${total.toFixed(2)}`;
}

// 3. NUEVA: Función para filtrar los gastos localmente
function filterExpenses() {
    const selectedCategory = document.getElementById('filterCategory').value;
    
    if (selectedCategory === "Todos") {
        // Si elige "Todos", mostramos la lista completa
        renderExpenses(allExpenses);
    } else {
        // Si elige una categoría, filtramos el array global
        const filtered = allExpenses.filter(expense => expense.category === selectedCategory);
        renderExpenses(filtered);
    }
}

// 4. NUEVA: Función para descargar el archivo Excel
function exportExcel() {
    // Redireccionar directamente a la ruta del backend inicia la descarga del archivo automáticamente
    window.location.href = `${API_URL}/export`;
}

// 5. Agregar un gasto
async function addExpense() {
    const descInput = document.getElementById('descInput');
    const amountInput = document.getElementById('amountInput');
    const categoryInput = document.getElementById('categoryInput');

    if (!descInput.value || !amountInput.value) {
        alert("Por favor, completa la descripción y el monto.");
        return;
    }

    const newExpense = {
        id: Date.now(),
        description: descInput.value,
        amount: parseFloat(amountInput.value),
        category: categoryInput.value
    };

    await fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(newExpense)
    });
    
    descInput.value = "";
    amountInput.value = "";
    
    // Restablecer el filtro a "Todos" al agregar un nuevo gasto
    document.getElementById('filterCategory').value = "Todos";
    loadExpenses();
}

// 6. Eliminar un gasto
async function deleteExpense(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadExpenses();
}

// Inicializar
loadExpenses();