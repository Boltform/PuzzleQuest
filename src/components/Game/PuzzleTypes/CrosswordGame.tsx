import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { AudioPlayer } from '../../ui/AudioPlayer';
import { CrosswordPuzzle } from '../../../data/puzzleTypes';
import { Clock, Lightbulb, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { formatTime, getDifficultyColor } from '../../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface CrosswordGameProps {
  puzzle: CrosswordPuzzle;
  onAnswer: (answer: string | number, timeSpent: number) => void;
  onHint: () => string | null;
  showResult?: boolean;
  isCorrect?: boolean;
}

export function CrosswordGame({ 
  puzzle, 
  onAnswer, 
  onHint, 
  showResult = false, 
  isCorrect = false 
}: CrosswordGameProps) {
  const [userGrid, setUserGrid] = useState<(string | null)[][]>(() => 
    puzzle.grid.map(row => row.map(cell => cell === null ? null : ''))
  );
  const [selectedCell, setSelectedCell] = useState<{row: number, col: number} | null>(null);
  const [selectedClue, setSelectedClue] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(puzzle.timeLimit || 0);
  const [startTime] = useState(Date.now());
  const [hints, setHints] = useState<string[]>([]);
  const [completedWords, setCompletedWords] = useState<Set<number>>(new Set());
  const inputRefs = useRef<(HTMLInputElement | null)[][]>([]);

  // Initialize input refs
  useEffect(() => {
    inputRefs.current = puzzle.grid.map(row => 
      row.map(() => null)
    );
  }, [puzzle.grid]);

  useEffect(() => {
    if (!puzzle.timeLimit) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [puzzle.timeLimit]);

  // Check for completed words whenever the grid changes
  useEffect(() => {
    const newCompletedWords = new Set<number>();
    
    puzzle.clues.forEach(clue => {
      const word = getWordFromGrid(clue);
      if (word.toLowerCase() === clue.answer.toLowerCase()) {
        newCompletedWords.add(clue.number);
      }
    });
    
    setCompletedWords(newCompletedWords);
  }, [userGrid, puzzle.clues]);

  const getWordFromGrid = (clue: any) => {
    let word = '';
    const { startRow, startCol, direction, answer } = clue;
    
    for (let i = 0; i < answer.length; i++) {
      const row = direction === 'across' ? startRow : startRow + i;
      const col = direction === 'across' ? startCol + i : startCol;
      
      if (row < userGrid.length && col < userGrid[0].length) {
        word += userGrid[row][col] || '';
      }
    }
    
    return word;
  };

  const handleCellClick = (row: number, col: number) => {
    if (puzzle.grid[row][col] === null || showResult) return;
    
    setSelectedCell({ row, col });
    
    // Find clue that contains this cell
    const clue = puzzle.clues.find(c => {
      const { startRow, startCol, direction, answer } = c;
      if (direction === 'across') {
        return row === startRow && col >= startCol && col < startCol + answer.length;
      } else {
        return col === startCol && row >= startRow && row < startRow + answer.length;
      }
    });
    
    if (clue) {
      setSelectedClue(clue.number);
    }
    
    // Focus the input
    setTimeout(() => {
      const input = inputRefs.current[row]?.[col];
      if (input) {
        input.focus();
      }
    }, 0);
  };

  const handleInputChange = (row: number, col: number, value: string) => {
    // Only allow single letters and handle special keys properly
    const sanitizedValue = value.replace(/[^a-zA-Z]/g, '').toUpperCase();
    
    if (sanitizedValue.length > 1) {
      // If multiple characters, take only the last one
      const lastChar = sanitizedValue.slice(-1);
      updateCell(row, col, lastChar);
    } else {
      updateCell(row, col, sanitizedValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, row: number, col: number) => {
    // Prevent default behavior for special keys
    if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault();
      updateCell(row, col, '');
      return;
    }
    
    // Handle arrow key navigation
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || 
        e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      navigateGrid(e.key, row, col);
      return;
    }
    
    // Handle Tab for word navigation
    if (e.key === 'Tab') {
      e.preventDefault();
      navigateToNextWord();
      return;
    }
    
    // Only allow letters
    if (!/^[a-zA-Z]$/.test(e.key)) {
      e.preventDefault();
    }
  };

  const updateCell = (row: number, col: number, value: string) => {
    const newGrid = [...userGrid];
    newGrid[row][col] = value;
    setUserGrid(newGrid);
    
    // Auto-advance to next cell if we entered a letter
    if (value && selectedClue) {
      const clue = puzzle.clues.find(c => c.number === selectedClue);
      if (clue) {
        const nextCell = getNextCellInWord(clue, row, col);
        if (nextCell) {
          setSelectedCell(nextCell);
          setTimeout(() => {
            const input = inputRefs.current[nextCell.row]?.[nextCell.col];
            if (input) {
              input.focus();
            }
          }, 0);
        }
      }
    }
  };

  const getNextCellInWord = (clue: any, currentRow: number, currentCol: number) => {
    const { startRow, startCol, direction, answer } = clue;
    
    if (direction === 'across') {
      const nextCol = currentCol + 1;
      if (nextCol < startCol + answer.length) {
        return { row: currentRow, col: nextCol };
      }
    } else {
      const nextRow = currentRow + 1;
      if (nextRow < startRow + answer.length) {
        return { row: nextRow, col: currentCol };
      }
    }
    
    return null;
  };

  const navigateGrid = (key: string, row: number, col: number) => {
    let newRow = row;
    let newCol = col;
    
    switch (key) {
      case 'ArrowUp':
        newRow = Math.max(0, row - 1);
        break;
      case 'ArrowDown':
        newRow = Math.min(puzzle.grid.length - 1, row + 1);
        break;
      case 'ArrowLeft':
        newCol = Math.max(0, col - 1);
        break;
      case 'ArrowRight':
        newCol = Math.min(puzzle.grid[0].length - 1, col + 1);
        break;
    }
    
    // Find next valid cell
    while (puzzle.grid[newRow][newCol] === null) {
      if (key === 'ArrowUp' && newRow > 0) newRow--;
      else if (key === 'ArrowDown' && newRow < puzzle.grid.length - 1) newRow++;
      else if (key === 'ArrowLeft' && newCol > 0) newCol--;
      else if (key === 'ArrowRight' && newCol < puzzle.grid[0].length - 1) newCol++;
      else break;
    }
    
    if (puzzle.grid[newRow][newCol] !== null) {
      handleCellClick(newRow, newCol);
    }
  };

  const navigateToNextWord = () => {
    const currentIndex = puzzle.clues.findIndex(c => c.number === selectedClue);
    const nextIndex = (currentIndex + 1) % puzzle.clues.length;
    const nextClue = puzzle.clues[nextIndex];
    
    setSelectedClue(nextClue.number);
    setSelectedCell({ row: nextClue.startRow, col: nextClue.startCol });
    
    setTimeout(() => {
      const input = inputRefs.current[nextClue.startRow]?.[nextClue.startCol];
      if (input) {
        input.focus();
      }
    }, 0);
  };

  const handleSubmit = () => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    const completionRate = completedWords.size / puzzle.clues.length;
    onAnswer(completionRate >= 0.8 ? 'complete' : 'incomplete', timeSpent);
  };

  const handleHintRequest = () => {
    const hint = onHint();
    if (hint) {
      setHints(prev => [...prev, hint]);
    }
  };

  const resetPuzzle = () => {
    setUserGrid(puzzle.grid.map(row => row.map(cell => cell === null ? null : '')));
    setSelectedCell(null);
    setSelectedClue(null);
    setCompletedWords(new Set());
  };

  const getCellNumber = (row: number, col: number) => {
    const clue = puzzle.clues.find(c => c.startRow === row && c.startCol === col);
    return clue ? clue.number : null;
  };

  const isCellInSelectedWord = (row: number, col: number) => {
    if (!selectedClue) return false;
    
    const clue = puzzle.clues.find(c => c.number === selectedClue);
    if (!clue) return false;
    
    const { startRow, startCol, direction, answer } = clue;
    
    if (direction === 'across') {
      return row === startRow && col >= startCol && col < startCol + answer.length;
    } else {
      return col === startCol && row >= startRow && row < startRow + answer.length;
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg">{puzzle.title}</CardTitle>
            <Badge variant="outline" className={getDifficultyColor(puzzle.difficulty)}>
              Level {puzzle.difficulty}
            </Badge>
          </div>
          
          {puzzle.timeLimit && (
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4" />
              <span className={timeLeft <= 10 ? 'text-red-500 font-bold' : ''}>
                {formatTime(timeLeft)}
              </span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        <div>
          <p className="text-sm text-muted-foreground mb-2">{puzzle.description}</p>
          <p className="text-lg font-medium">{puzzle.question}</p>
          <div className="mt-2">
            <AudioPlayer text={puzzle.question} />
          </div>
        </div>

        {/* Progress indicator */}
        <div className="text-sm text-muted-foreground">
          Words completed: {completedWords.size}/{puzzle.clues.length}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Crossword Grid */}
          <div className="flex justify-center">
            <div className="inline-block">
              {puzzle.grid.map((row, rowIndex) => (
                <div key={rowIndex} className="flex">
                  {row.map((cell, colIndex) => {
                    const cellNumber = getCellNumber(rowIndex, colIndex);
                    const isSelected = selectedCell?.row === rowIndex && selectedCell?.col === colIndex;
                    const isInSelectedWord = isCellInSelectedWord(rowIndex, colIndex);
                    
                    if (cell === null) {
                      return (
                        <div
                          key={`${rowIndex}-${colIndex}`}
                          className="w-8 h-8 border border-gray-300 bg-gray-800"
                        />
                      );
                    }
                    
                    return (
                      <div
                        key={`${rowIndex}-${colIndex}`}
                        className={`relative w-8 h-8 border border-gray-400 ${
                          isSelected ? 'bg-blue-200' : 
                          isInSelectedWord ? 'bg-blue-100' : 'bg-white'
                        }`}
                        onClick={() => handleCellClick(rowIndex, colIndex)}
                      >
                        {cellNumber && (
                          <span className="absolute top-0 left-0 text-xs font-bold leading-none p-0.5">
                            {cellNumber}
                          </span>
                        )}
                        <input
                          ref={el => {
                            if (inputRefs.current[rowIndex]) {
                              inputRefs.current[rowIndex][colIndex] = el;
                            }
                          }}
                          type="text"
                          value={userGrid[rowIndex][colIndex] || ''}
                          onChange={(e) => handleInputChange(rowIndex, colIndex, e.target.value)}
                          onKeyDown={(e) => handleKeyDown(e, rowIndex, colIndex)}
                          className="w-full h-full text-center text-sm font-bold bg-transparent border-none outline-none uppercase"
                          maxLength={1}
                          disabled={showResult}
                        />
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Clues */}
          <div className="space-y-4">
            <h3 className="font-semibold">Clues</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {puzzle.clues.map((clue) => (
                <div
                  key={clue.number}
                  className={`p-2 rounded cursor-pointer transition-colors ${
                    selectedClue === clue.number ? 'bg-blue-100' : 'hover:bg-gray-50'
                  } ${completedWords.has(clue.number) ? 'bg-green-50 border-green-200' : ''}`}
                  onClick={() => {
                    setSelectedClue(clue.number);
                    setSelectedCell({ row: clue.startRow, col: clue.startCol });
                  }}
                >
                  <div className="flex items-start gap-2">
                    <span className="font-bold text-sm">{clue.number}.</span>
                    <div className="flex-1">
                      <span className="text-sm">{clue.clue}</span>
                      <div className="text-xs text-muted-foreground">
                        {clue.direction} • {clue.answer.length} letters
                      </div>
                      {completedWords.has(clue.number) && (
                        <CheckCircle className="h-4 w-4 text-green-600 inline ml-2" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Word Bank */}
        {puzzle.wordBank && puzzle.wordBank.length > 0 && (
          <div>
            <h4 className="font-semibold mb-2">Word Bank</h4>
            <div className="flex flex-wrap gap-2">
              {puzzle.wordBank.map((word, index) => (
                <Badge
                  key={index}
                  variant={puzzle.availableWords.includes(word) ? "default" : "outline"}
                  className="cursor-pointer"
                >
                  {word}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleHintRequest}
              disabled={showResult}
              className="flex items-center gap-2"
            >
              <Lightbulb className="h-4 w-4" />
              Hint ({puzzle.hints.length - hints.length} left)
            </Button>
            
            <Button
              variant="outline"
              onClick={resetPuzzle}
              disabled={showResult}
              className="flex items-center gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
          </div>

          <Button
            onClick={handleSubmit}
            disabled={showResult}
            className="flex items-center gap-2"
          >
            Submit
          </Button>
        </div>

        <AnimatePresence>
          {hints.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2"
            >
              <h4 className="font-medium text-sm">Hints:</h4>
              {hints.map((hint, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg text-sm"
                >
                  💡 {hint}
                  <div className="mt-2">
                    <AudioPlayer text={hint} />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-lg flex items-start gap-3 ${
                isCorrect 
                  ? 'bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800' 
                  : 'bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800'
              }`}
            >
              {isCorrect ? (
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
              )}
              <div className="flex-1">
                <p className="font-medium mb-2">
                  {isCorrect ? 'Crossword completed!' : `Good effort! ${completedWords.size}/${puzzle.clues.length} words completed`}
                </p>
                <p className="text-sm text-muted-foreground">
                  {puzzle.explanation}
                </p>
                <div className="mt-2">
                  <AudioPlayer text={puzzle.explanation} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}