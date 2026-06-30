function generateProblem() {
    let a = Math.floor(Math.random() * 10) + 1;
    let b = Math.floor(Math.random() * 10) + 1;

    return {
        question: `Solve: ${a}x + ${b} = ${a + b}`,
        answer: 1
    };
}
