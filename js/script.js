import { db } from "./firebase-config.js";
import { 
    collection, 
    addDoc, 
    onSnapshot, 
    query 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const form = document.querySelector("#transaction-form");
const transactionList = document.querySelector("#transaction-list");
const totalBalanceEl = document.querySelector("#total-balance");

// Função para salvar transação no Firestore
const handleFormSubmit = async (e) => {
    e.preventDefault();

    // Desestruturação dos valores capturados no formulário
    const description = document.querySelector("#description").value;
    const amount = Number(document.querySelector("#amount").value);
    const type = document.querySelector("#type").value;

    try {
        await addDoc(collection(db, "transactions"), {
            description,
            amount,
            type,
            createdAt: new Date()
        });
        form.reset();
    } catch (error) {
        console.error("Erro ao salvar transação: ", error);
    }
};

form.addEventListener("submit", handleFormSubmit);

// Função para listar dados e calcular saldo em tempo real (onSnapshot)
const initRealtimeData = () => {
    const q = query(collection(db, "transactions"));

    onSnapshot(q, (snapshot) => {
        transactionList.innerHTML = "";
        let totalReceitas = 0;
        let totalDespesas = 0;

        snapshot.forEach((doc) => {
            // Desestruturação dos dados vindos do documento do Firestore
            const { description, amount, type } = doc.data();

            if (type === "receita") {
                totalReceitas += amount;
            } else {
                totalDespesas += amount;
            }

            // Renderizando na tela
            const li = document.createElement("li");
            li.textContent = `${description}: R$ ${amount.toFixed(2)} (${type})`;
            transactionList.appendChild(li);
        });

        // Cálculo do saldo final
        const saldoFinal = totalReceitas - totalDespesas;
        totalBalanceEl.textContent = `R$ ${saldoFinal.toFixed(2)}`;
    });
};

initRealtimeData();