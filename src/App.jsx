import React from "react";
import "./App.css";
import { clsx } from "clsx";
import Header from "./components/Header";
import Status from "./components/Status";
import { languages } from "./components/language";
import { getRandomWord } from "./components/utils";
import Confetti from "react-confetti";

export default function Hangman() {
  const [currentWord, setCurrentWord] = React.useState(() => getRandomWord());
  const [guessedLetters, setGuessedLetters] = React.useState([]);

  const wrongGuessCount = guessedLetters.filter(
    (letter) => !currentWord.includes(letter),
  ).length;

  function addGuessedLetter(letter) {
    setGuessedLetters((prevLetters) =>
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter],
    );
  }

  const languageElements = languages.map((lang, index) => {
    const isLanguageLost = index < wrongGuessCount;
    const styles = {
      backgroundColor: lang.backgroundColor,
      color: lang.color,
    };
    return (
      <span
        style={styles}
        key={lang.name}
        className={`chip ${isLanguageLost ? "lost" : ""}`}
      >
        {lang.name}
      </span>
    );
  });

  const isGameLost = wrongGuessCount >= languageElements.length - 1;
  const isGameWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));

  const isGameOver = isGameLost || isGameWon;

  const letterElements = currentWord.split("").map((letter, index) => {
    const isGuessed = guessedLetters.includes(letter);
    const shouldRevealLetter = isGameLost || isGuessed;
    const letterClassName = clsx(
      isGameLost && !guessedLetters.includes(letter) && "missed-letter",
    );
    // const isCorrect = isGuessed && currentWord.includes(letter);
    return (
      <>
        <span key={index} className={letterClassName}>
          {shouldRevealLetter ? letter.toUpperCase() : " "}
        </span>
      </>
    );
  });

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const isLastGuessIncorrect =
    lastGuessedLetter && !currentWord.includes(lastGuessedLetter);

  const alphabets = "abcdefghijklmnopqrstuvwxyz";

  const keyboardElements = alphabets.split("").map((letter, index) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && currentWord.includes(letter);
    const isWrong = isGuessed && !currentWord.includes(letter);
    const className = clsx({
      correct: isCorrect,
      wrong: isWrong,
    });

    return (
      <button
        className={className}
        onClick={() => addGuessedLetter(letter)}
        key={index}
        disabled={isGameOver}
      >
        {letter.toUpperCase()}
      </button>
    );
  });

  function newGame() {
    setCurrentWord(getRandomWord());
    setGuessedLetters([]);
  }

  return (
    <main>
      {isGameWon && <Confetti recycle={false} numberOfPieces={1000} />}
      {isGameLost && <div className="lose-message">💀 GAME OVER 💀</div>}
      <Header />
      <Status
        isGameLost={isGameLost}
        isGameWon={isGameWon}
        isGameOver={isGameOver}
        isLastGuessIncorrect={isLastGuessIncorrect}
        wrongGuessCount={wrongGuessCount}
      />
      <section className="language-chips">{languageElements}</section>
      <section className="word">{letterElements}</section>
      <section className="keyboard">{keyboardElements}</section>
      {isGameOver && (
        <button className="new-game" onClick={newGame}>
          New Game
        </button>
      )}
    </main>
  );
}
