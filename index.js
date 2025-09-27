//トランプを作成
let result = [];
const mark = ["♠", "♦", "♣", "♥"];
const num = [ "A",  "2",  "3",  "4",  "5",  "6",  "7",  "8",  "9",  "10",  "J",  "Q",  "K",];

for (let i = 0; i < mark.length; i++) {
    for (let j = 0; j < num.length; j++) {
        let card = { mark: mark[i], num: num[j] };
        result.push(card);
    }
}
console.log(result);

//トランプをシャッフル
const shuffleArray = (result) => {
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
};
shuffleArray(result);

//トランプをHTML上に表示
const cardsContainer = document.getElementById("cards");

result.forEach(card => {
const cardDiv = document.createElement("div");
cardDiv.className = "card";
cardDiv.setAttribute("data-open", "false");
cardDiv.setAttribute("data-symbol", card.mark + card.num);
cardDiv.textContent = card.mark + card.num;
cardsContainer.appendChild(cardDiv);
});
console.log(result);

//トランプを2枚までめくる
const cards = document.querySelectorAll('.card');
let openCards = [];

cards.forEach(card => {
    card.addEventListener('click', () => {
        if(openCards.length >= 2 ){
            return;
        }
        // すでに開いてるカードは無視（data-open="true" ならreturn）
        if (card.getAttribute('data-open') === 'true'){
            return;
        } 
    card.setAttribute('data-open', 'true');
    openCards.push(card);

//2枚めくった時の条件分岐
    if (openCards.length === 2) {
        const card1 = openCards[0];
        const card2 = openCards[1];
        const num1 = card1.dataset.symbol.slice(1); // ♠A → A
        const num2 = card2.dataset.symbol.slice(1); // ♥A → A
        if (num1 === num2) {
            openCards = [];
        }else{
            setTimeout(() => {
            card1.setAttribute("data-open", "false");
            card2.setAttribute("data-open", "false");
            openCards = [];
            }, 1500);
        }
    }
    const isFinished = [...cards].every(card => card.dataset.open === "true");
    if (isFinished) {
        alert("ゲームクリア！🎉");
    }
  });
});

//ゲームリセット
const restartBtn = document.getElementById("restart");

restartBtn.addEventListener("click", () => {

    cards.forEach(card => {
    card.dataset.open = "false";       // 状態を伏せる
    });

    openCards = []; // めくられてるカードの記録もリセット
});

