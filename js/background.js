function createCodeBackground() {
  const codeBackground = document.getElementById('codeBackground');
  const codeLines = [
    'function solve() {', 'let result = [];', 'return result;', 
    'class Algorithm {', 'def binary_search(arr, target):', 
    'SELECT * FROM students', 'import React from "react";'
  ];

  for (let i = 0; i < 15; i++) {
    const line = document.createElement('div');
    line.className = 'code-line';
    line.textContent = codeLines[Math.floor(Math.random() * codeLines.length)];
    line.style.top = Math.random() * 100 + '%';
    line.style.animationDelay = Math.random() * 20 + 's';
    line.style.animationDuration = (15 + Math.random() * 10) + 's';
    codeBackground.appendChild(line);
  }
}

createCodeBackground();
