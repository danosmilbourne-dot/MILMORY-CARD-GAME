<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Milmory Card Game</title>
    <style>
        body {
            min-height: 100vh;
            min-width: 100vh;
            background-color: #12181f;
            color: #fff;
        }

        h1 {
            text-align: center;
            font-weight: 700;
            font-size: 50px;
        }

        p {
            text-align: center;
            font-size: 30px;
            font-weight: bold;
        }

        .actions {
            display: flex;
            justify-content: center;
        }

        .actions button {
            background-color: #27ae60;
            color: #ffffff;
            font-size: 30px;
            padding: 8px 16px;
            border-radius: 10px;
            cursor: pointer;
        }

        .gridContainer {
            display: grid;
            grid-template-columns: repeat(6, 140px);
            grid-gap: 16px;
            justify-content: center;
            grid-template-rows: repeat(2, calc(140px / 2 * 3));
        }

        .card {
            height: calc(140px / 2 * 3);
            width: 140px;
            background-color: #fff;
            border-radius: 10px;
            position: relative;
            transform-style: preserve-3d;
            transition: all 0.5s ease-in-out;
            cursor: pointer;
        }

        .front-image {
            width: 60px;
            height: 60px;
        }

        .card.flipped {
            transform: rotateY(180deg);
        }

        .front,
        .back {
            backface-visibility: hidden;
            position: absolute;
            border-radius: 10px;
            top: 0;
            left: 0;
            height: 100%;
            width: 100%;
        }

        .card .front {
            transform: rotateY(180deg);
            display: flex;
            justify-content: center;
            align-items: center;
        }

        .card .back {
            background-image: url("data:image/svg+xml,<svg id='patternId' width='100%' height='100%' xmlns='http://www.w3.org/2000/svg'><defs><pattern id='a' patternUnits='userSpaceOnUse' width='50' height='50' patternTransform='scale(2) rotate(30)'><rect x='0' y='0' width='100%' height='100%' fill='%234caf50ff'/><path d='M27.726 20.284c.048-.237.144-.462.18-.7.028-.297.083-.597.062-.9a4.476 4.476 0 00-.216-1.25c-.124-.304-.227-.627-.433-.892-.17-.269-.343-.544-.592-.747-.167-.167-.363-.316-.462-.54a1.342 1.342 0 01.345-1.643c.506-.441 1.346-.408 1.805.087.297.287.375.706.519 1.076.141.376.17.778.228 1.172 0 .333.011.666-.006.998-.055.354-.086.718-.177 1.068-.06.221-.146.434-.227.649a4.721 4.721 0 01-.557 1.002c-.132.212-.33.388-.459.608zm2.018 2.018c.186-.17.381-.328.58-.48.368-.255.757-.49 1.188-.625.352-.156.735-.231 1.115-.29.28-.014.554-.08.836-.064.395-.007.792.003 1.177.097.423.038.813.22 1.212.356.625.232 1 .965.816 1.607-.169.671-.91 1.12-1.583.963-.338-.068-.628-.285-.835-.555-.206-.204-.405-.42-.669-.55-.249-.17-.505-.333-.797-.419a3.393 3.393 0 00-1.041-.262c-.435-.081-.887-.042-1.32.022 -.232.03 -.46 .117 -.679 .2zm10.891 .4c -.24 -.72 -.719 -1.939 -1.878 -3.098a7.585 7.585 0 00 -3.018 -1.878 7.32 7.32 0 00 -3.017 -.4 7.394 7.394 0 00 -.74 -3).017 7.394 7.394 0 00 -3.017 .4 7.585 7.585 0 00 -3.018 1.878c-1.159 1.159-1.638 2.378-1.878 3.098-.24 .72-.36 1.5-.36 2.28s.12 1.56 .36 2.28c .24 .72 .719 1.939 1.878 3.098a7.585 7.585 0 003.018 1.878c1 .333 2 .5 3 .5s2-.167 3-.5a7.585 7.585 0 003.018-1.878c1.159-1.159 1.638-2.378 1.878-3.098 .24-.72 .36-1.5 .36-2.28s-.12-1.56-.36-2.28z' fill='%23ffffffff'/></pattern></defs><rect width='100%' height='100%' fill='url(%23a)'/></svg>");
            background-size: cover;
            background-position: center center;
            backface-visibility: hidden;
        }
    </style>
    <script src="index.js" defer></script>
</head>
<body>
    <h1>MILMORY CARD GAME</h1>
    <div class="gridContainer">
    </div>
    <p class="score">Score: <span id="score">0</span></p>
    <div class="actions">
        <button onclick="restart()">restart</button>
    </div>
</body>
</html>