export const GAME_CONFIG = Object.freeze({
  hintLimit: 3,
  scoring: Object.freeze({
    crosswordCorrect: 100,
    evidenceFound: 50,
    codeSolved: 150,
    analysisCorrect: 200,
    verdictCorrect: 300,
    hintPenalty: 50,
    wrongAnswerPenalty: 20,
  }),
});
