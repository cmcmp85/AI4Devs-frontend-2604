export const formatAverageScore = (averageScore: number): string => {
    if (averageScore === 0) {
        return 'Sin puntuación';
    }

    return Number.isInteger(averageScore) ? String(averageScore) : averageScore.toFixed(1);
};
