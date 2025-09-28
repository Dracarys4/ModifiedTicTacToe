const gameCells = document.querySelectorAll('.gamecell');
const resetButton = document.querySelector('main button');

const namesDialog = document.querySelector('.names-dialog');
const namesDialogButton_3 = namesDialog.querySelector('#dim3Button');
const namesDialogButton_5 = namesDialog.querySelector('#dim5Button');
const namesDialogButton_7 = namesDialog.querySelector('#dim7Button');

const dim3 = 3;
const dim5 = 5;
const dim7 = 7;

const Player = (name, symbol) => {
    const getSymbol = () => symbol;
    const getName = () => name;
    return {getSymbol, getName};
}

let finalImgHeight = 0;
//let finalImgHeight_alexHead = 0;
let finalImgWidth = 0;
let player1Icon, player2Icon;

//Initialization of Players
namesDialog.showModal();

namesDialog.addEventListener('change', (event) => {
    const form = namesDialog.querySelector('form');
    if (form.checkValidity()) {
        event.preventDefault();
        if(document.getElementById("theme").value === "1"){
            document.getElementById("mira1").style.display = "inline";
            document.getElementById("rumi1").style.display = "inline";
            document.getElementById("zoey1").style.display = "inline";
            
            document.getElementById("mira2").style.display = "inline";
            document.getElementById("rumi2").style.display = "inline";
            document.getElementById("zoey2").style.display = "inline";

            document.getElementById("steve1").style.display = "none";
            document.getElementById("alex1").style.display = "none";
            document.getElementById("pig1").style.display = "none";
            document.getElementById("cow1").style.display = "none";
            document.getElementById("creeper1").style.display = "none";
            document.getElementById("enderman1").style.display = "none";
            
            document.getElementById("steve2").style.display = "none";
            document.getElementById("alex2").style.display = "none";
            document.getElementById("pig2").style.display = "none";
            document.getElementById("cow2").style.display = "none";
            document.getElementById("creeper2").style.display = "none";
            document.getElementById("enderman2").style.display = "none";
        }
        else {
            document.getElementById("mira1").style.display = "none";
            document.getElementById("rumi1").style.display = "none";
            document.getElementById("zoey1").style.display = "none";
            
            document.getElementById("mira2").style.display = "none";
            document.getElementById("rumi2").style.display = "none";
            document.getElementById("zoey2").style.display = "none";

            document.getElementById("steve1").style.display = "inline";
            document.getElementById("alex1").style.display = "inline";
            document.getElementById("pig1").style.display = "inline";
            document.getElementById("cow1").style.display = "inline";
            document.getElementById("creeper1").style.display = "inline";
            document.getElementById("enderman1").style.display = "inline";
            
            document.getElementById("steve2").style.display = "inline";
            document.getElementById("alex2").style.display = "inline";
            document.getElementById("pig2").style.display = "inline";
            document.getElementById("cow2").style.display = "inline";
            document.getElementById("creeper2").style.display = "inline";
            document.getElementById("enderman2").style.display = "inline";
        }
    }
    
    let dropdownListChar1 = document.getElementById('characters1');
    let dropdownListChar2 = document.getElementById('characters2');

    if(dropdownListChar1.selectedIndex != 0){
        dropdownListChar2.options[dropdownListChar1.selectedIndex].style.display = "none";
    }
    if(dropdownListChar2.selectedIndex != 0){
        dropdownListChar1.options[dropdownListChar2.selectedIndex].style.display = "none";
    }
});

namesDialogButton_3.addEventListener('click', (event) => {
    const form = namesDialog.querySelector('form');
    const player1Name = form.querySelector('#name1');
    const player2Name = form.querySelector('#name2');
    document.querySelector('#dim3Conditional').style.display = "grid";
    if (form.checkValidity()) {
        event.preventDefault(); // Don't want to submit this form
        const player1 = Player(player1Name.value, 'X');
        const player2 = Player(player2Name.value, 'O');

        if(document.getElementById("theme").value === "1"){
            document.getElementById("mainBody").style.background = "url('background/kpopBackground.png') no-repeat center / cover";
        }
        else{
            document.getElementById("mainBody").style.background = "url('background/minecraftBackground.png') no-repeat center center / cover";
        }

        player1Icon = document.getElementById("characters1").value;
        player2Icon = document.getElementById("characters2").value;

        namesDialog.close();
        finalImgHeight = 100;
        finalImgWidth = 100;

        // if(player1Icon === 'sprites/mc/alexHead.png' || player2Icon === 'sprites/mc/alexHead.png'){
        //     finalImgHeight_alexHead = 135
        // }

        gameInitialization(player1, player2, dim3);
    } 
});

namesDialogButton_5.addEventListener('click', (event) => {
    const form = namesDialog.querySelector('form');
    const player1Name = form.querySelector('#name1');
    const player2Name = form.querySelector('#name2');
    document.querySelector('#dim5Conditional').style.display = "grid";
    if (form.checkValidity()) {
        event.preventDefault(); // Don't want to submit this form
        const player1 = Player(player1Name.value, 'X');
        const player2 = Player(player2Name.value, 'O');

        if(document.getElementById("theme").value === "1"){
            document.getElementById("mainBody").style.background = "url('background/kpopBackground.png') no-repeat center / cover";
        }
        else{
            document.getElementById("mainBody").style.background = "url('background/minecraftBackground.png') no-repeat center center / cover";
        }

        player1Icon = document.getElementById("characters1").value;
        player2Icon = document.getElementById("characters2").value;

        namesDialog.close();
        finalImgHeight = 65;
        finalImgWidth = 65;

        // if(player1Icon === 'sprites/mc/alexHead.png' || player2Icon === 'sprites/mc/alexHead.png'){
        //     finalImgHeight_alexHead = 80
        // }

        gameInitialization(player1, player2, dim5);
    } 
});

namesDialogButton_7.addEventListener('click', (event) => {
    const form = namesDialog.querySelector('form');
    const player1Name = form.querySelector('#name1');
    const player2Name = form.querySelector('#name2');
    document.querySelector('#dim7Conditional').style.display = "grid";
    if (form.checkValidity()) {
        event.preventDefault(); // Don't want to submit this form
        const player1 = Player(player1Name.value, 'X');
        const player2 = Player(player2Name.value, 'O');

        if(document.getElementById("theme").value === "1"){
            document.getElementById("mainBody").style.background = "url('background/kpopBackground.png') no-repeat center / cover";
        }
        else{
            document.getElementById("mainBody").style.background = "url('background/minecraftBackground.png') no-repeat center center / cover";
        }

        player1Icon = document.getElementById("characters1").value;
        player2Icon = document.getElementById("characters2").value;
        
        namesDialog.close();
        finalImgHeight = 30;
        finalImgWidth = 30;
        
        // if(player1Icon === 'sprites/mc/alexHead.png' || player2Icon === 'sprites/mc/alexHead.png'){
        //     finalImgHeight_alexHead = 80
        // }

        gameInitialization(player1, player2, dim7);
    } 
});

//Game Initialization after player names being chosen
function gameInitialization(player1, player2, dimensions) {

    const abs_size = dimensions * dimensions;

    const gameBoard = (() => {
        let gameBoardArray = new Array(abs_size).fill(null);
    
        const addToArray = (symbol, position) => {
            gameBoardArray[position] = symbol;
        }
    
        const clearArray = () => {
            gameBoardArray = new Array(abs_size).fill(null);
        }
    
        const getGameBoardRows = () => {
            const copyGameArray = [...gameBoardArray];
            const res = [];
            for (let i = 0; i < gameBoardArray.length / dimensions; i++) {
                res.push(copyGameArray.splice(0, dimensions));
            }
            return res;
        }
    
        const getGameBoardColumns = () => {
            const copyGameArray = [...gameBoardArray];
            const res = [];
            for(let i = 0; i < dimensions; i++) {
                res.push([]);
            }

            for (let i = 0; i < gameBoardArray.length; i++) {
                res[i % dimensions].push(copyGameArray[i]);
            }
            return res;
        }
    
        const getGameBoardDiagonals = () => {
            const copyGameArray = [...gameBoardArray];
            let diagonal1 = new Array(dimensions);
            let diagonal2 = new Array(dimensions);
            let diag1_iter = 0;
            let diag2_iter = dimensions - 1;
            for (let i = 0; i < dimensions; i++) {
                diagonal1[i] = copyGameArray[diag1_iter];
                diagonal2[i] = copyGameArray[diag2_iter];
                
                diag1_iter = diag1_iter + (dimensions + 1);
                diag2_iter = diag2_iter + (dimensions - 1);
            }
            return [diagonal1, diagonal2];
        }
    
        const areItemsOfArrayEqual = (arr) => {
            const res = {
                areItemsEqual: null,
                winnerSymbol: ''
            };
            for (let i = 0; i < arr.length - 1; i++) {
                if (arr[i] !== arr[i + 1] || arr[i] === null) {
                    res.areItemsEqual = false;
                    return res;
                }
            }
            res.areItemsEqual = true;
            res.winnerSymbol = arr[0];
            return res;
        } 
    
        const checkWinner = () => {
            const gameRows = getGameBoardRows();
            const gameColumns = getGameBoardColumns();
            const gameDiagonals = getGameBoardDiagonals();
            const gameCombinations = [...gameRows, ...gameColumns, ...gameDiagonals];
    
            const result = {
                hasSomeoneWon: false,
                tie: false,
                winnerSymbol: '',
            };
            
            //Checks if there is a winner
            for (let i = 0; i < gameCombinations.length; i++) {
                const localRes = areItemsOfArrayEqual(gameCombinations[i]);
                if (localRes.areItemsEqual) {
                    result.hasSomeoneWon = true;
                    result.winnerSymbol = localRes.winnerSymbol;
                    return result;
                };
            }
    
            //Checks tie
            if (!gameBoardArray.includes(null)) {
                result.tie = true;
                return result;
            }
    
            return result;
        }
    
        return {addToArray, clearArray, checkWinner};
    
    })();
    
    
    const displayController = (() => {
        const playerTurnTitle = document.querySelector('main p');
        const winnerDialog = document.querySelector('.result-dialog');
        const winnerDialogMessage = winnerDialog.querySelector('h1');
    
        // Close dialog when click outside form
        winnerDialog.addEventListener('click', (event) => {
            if (event.target === winnerDialog) {
                winnerDialog.close();
            }
        });
        
        const addPlayerSymbol = (target, symbol) => {
            if(symbol === 'X') {
                //let player1Sprite = new Image((player1Icon === 'sprites/mc/alexHead.png') ? finalImgHeight_alexHead : finalImgHeight, finalImgWidth);
                let player1Sprite = new Image(finalImgHeight, finalImgWidth);
                player1Sprite.src = player1Icon;
                target.appendChild(player1Sprite);
            }
            else if(symbol === 'O') {
                //let player2Sprite = new Image((player2Icon === 'sprites/mc/alexHead.png') ? finalImgHeight_alexHead : finalImgHeight, finalImgWidth);
                let player2Sprite = new Image(finalImgHeight, finalImgWidth);
                player2Sprite.src = player2Icon;
                target.appendChild(player2Sprite);
            }
        }
    
        const changePlayerTurnTitle = (message) => {
            playerTurnTitle.textContent = message;
        }
    
        const showResultDialog = (message) => {
            winnerDialogMessage.textContent = message;
            winnerDialog.showModal();
        }
    
        const cleanGameboard = () => {
            gameCells.forEach(cell => {cell.textContent = ''})
        }
    
        return {addPlayerSymbol, changePlayerTurnTitle, showResultDialog, cleanGameboard};
        
    })();
    
    const game = ((firstPlayer, secondPlayer) => {
        let currentPlayer = firstPlayer;
        let gameEnded = false;
    
        //Initialization of PlayerTurnTitle
        displayController.changePlayerTurnTitle(`${currentPlayer.getName()}'s Turn`);
    
    
        const makePlayerMove = (cell, player) => {
            if(cell.hasChildNodes() || cell.nodeName === 'IMG'){
              return true;  
            }
            else {
                displayController.addPlayerSymbol(cell, player.getSymbol() );
                gameBoard.addToArray(player.getSymbol(), cell.dataset.position);
                return false;
            }
        }
    
        const parseSymbolToPlayer = (symbol, player1, player2) => {
            switch (symbol) {
                case player1.getSymbol():
                    return player1;
        
                case player2.getSymbol():
                    return player2;
    
                default:
                    throw new Error('Invalid symbol provided');
            }
        }
    
        const processGameResult = (player1, player2) => {
            const res = {gameEnded: false};
            
            const winnerObj = gameBoard.checkWinner();
            if (winnerObj.hasSomeoneWon) {
                const winnerPlayer = parseSymbolToPlayer(winnerObj.winnerSymbol, player1, player2);
                const message = `${winnerPlayer.getName()} Wins!`;
                displayController.showResultDialog(message);
                res.gameEnded = true;
            }
            else if (winnerObj.tie) {
                const message = `It's a Tie`;
                displayController.showResultDialog(message);
                res.gameEnded = true;
            }
    
            return res;
        }
    
        const changePlayerTurn = () => {
            currentPlayer = currentPlayer === firstPlayer ? secondPlayer : firstPlayer;
            const message = gameEnded ? 'Game End' : `${currentPlayer.getName()}'s Turn`;
            displayController.changePlayerTurnTitle(message);
        }
    
        const doPlayerTurn = function(e) {

            if(gameEnded) return;
            
            const isCellTaken = makePlayerMove(e.target, currentPlayer);
            if(isCellTaken) {
                return;
            }
            else {
                const result = processGameResult(firstPlayer, secondPlayer);
                gameEnded = result.gameEnded;
                changePlayerTurn();
            }
        }
    
        const cleanGame = function() {
            displayController.cleanGameboard();
            gameBoard.clearArray();
            displayController.changePlayerTurnTitle(`${currentPlayer.getName()}'s Turn`);
            gameEnded = false;
        }
    
        return {doPlayerTurn, cleanGame};
    
    })(player1, player2);
        
    resetButton.addEventListener('click', game.cleanGame);
    
    gameCells.forEach(cell => {
        cell.addEventListener('click', game.doPlayerTurn);
    });
}