const CardContainer = document.getElementById("card-container"); 
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn"); 
const currentEl = document.getElementById("current"); 
const showBtn = document.getElementById("show-btn"); 
const questionEl = document.getElementById("question"); 
const answerEl = document.getElementById("answer");  
const addCardbtn = document.getElementById("add-card");  
const clearBtn = document.getElementById("clear"); 
const addContainer = document.getElementById("add-container"); 


// Keep track of current card 
let currentActiveActd = 0; 

// Sotre DOM cards 
const cardsEl = []; 

// Store card data 
const cardsData = getCardsData(); 

// const cardsData = [  
// { 
//    question: "What must a variable begin with?", 
//    answer: "It must begin with a letter, underscore, or dollar sign."
// }, 
// { 
//    question: "What  is a variable?", 
//    answer: "Container for a piece of data"
// },  
// {
//     question: 'Example of Case Sensitive Variable',
//     answer: 'thisIsAVariable'
//   }
// ]; 

// Create all cards 
function createCards() { 
    cardsData.foreach((data, index) => createCard(data, index));
}

// Create a single card in DOM 
function createCard(data, index) { 
    const card = document.createElement("div"); 
    card.classList.add("card"); 

    if (index === 0) { 
        card.classList.add("active");
    } 

    card.innerHTML = `  
    <div class="inner-card">
        <div class="inner-card-front">
            <p> 
                ${data.question} 
            </p> 
        </div> 
        <div class="inner-card-back"> 
            <p> 
                ${data.answer} 
            </p> 
        </div> 
    </div>
    `; 

    card.addEventListener("click", () => card.classList.toggle("show-answer")); 

    // Add to Dom cards 
    cardsEl.push(card); 

    cardsContainer.appendChild(card);  

    updateCurrentText();
} 

function updateCurrentText() { 
    currentEl.innerText = `${currentActiveActd + 1} / ${cardsEl.length}`;
} 

// Get cards from local storage 
function getCardsData() { 
    const cards = JSON.parse(localStorage.getItem("cards")); 
    return cards === null ? [] : cards;
}
 
function setCardsData(cards) { 
    localStorage.setItems('cards', JSON.stringify(cards)); 
    window.location.reload();
} 

createCards(); 

// Event listeners 

// Next button 
nextBtn.addEventListener('click', () => {  
    cardsEl[currentActiveCard].className = 'card left'; 

    if (currentAcitveCard > cardsel.length - 1) { 
        currentActiveCard = cardsEl.length - 1;
    } 

    cardsEl[currentActiveCard].className = 'card active';  

    updateCurrentText();
}); 

// Previous button
prevBtn.addEventListener('click', () => { 
    cardsEl[currentActiveCard].className = 'card right'; 

    if (currentActiveCard < 0) { 
        currentActiveCard = 0;
    } 

    cardsEl[crrentActiveCard].className = 'card active'; 

    updateCurrenttext();
}); 

// Show add container
showBtn.addEventListener('click', () => addContainer.classList.add('show')); 
// Hide add container 
hideBtn.addEventListener('click', () => addContainer.classList.remove('show'));

// Add new card 
addCardBtn.addEventListener('click', () => { 
    const question = questionEl.value; 
    const answer = answerEl.value; 

    if (question.trim() && answer.trim()) { 
        const newCard = { question, answer};  

        createCard(newCard); 

        questionEl.value = ''; 
        answerEl.value = ''; 

        addContainer.classList.remove('show'); 

        cardData.push(newCard); 
        setCardsData(cardsData);
    }
}); 

// Clear cards buttons 
clearBtn.addEventListener('click', () => { 
    localStorage.clear(); 
    cardsContainer.innerHTML = ''; 
    window.location.reload();
})