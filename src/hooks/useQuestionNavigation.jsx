const useQuestionNavigation = ({allQuest, id}) => {
  const question = allQuest.find((q) => q.id === Number(id));
  const index = allQuest.findIndex((q) => q.id === Number(id));
  const prevQuest = allQuest[index - 1];
  const nextQuest = allQuest[index + 1];
  return {
    question,
    prevQuest,
    nextQuest
  };
};

export { useQuestionNavigation };
