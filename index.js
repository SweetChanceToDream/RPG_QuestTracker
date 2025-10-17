const player = {
    name: '',
    level: 1,
    gold: 0,
    inventory: [],
    stats: {
        health: 100,
        strength: 10,
        defense: 10
    }
}

const quests = [
    { id: 1, name: "Find the Lost Sword", difficulty: "Easy", reward: 50, completed: false },
    { id: 2, name: "Defeat the Dragon", difficulty: "Hard", reward: 250, completed: false }
]

const showPlayerInfo = () => {
    console.log(
                `
                Player: ${player.name}
                Level: ${player.level}
                Gold: ${player.gold}
                 `
                );
}

showPlayerInfo()

const showAllQuests = () => {
    quests.forEach(q => {
        console.log(
            `
            Quest ID: ${q.id}
            Name: ${q.name}
            Difficulty: ${q.difficulty}
            Completed: ${q.completed ? 'Yes' : 'No'}
            `
        );
    })
}

showAllQuests()

const completeQuest = (questId) => {
    const q = quests.find(q => q.id === questId);
    if (q && !q.completed) {
        q.completed = true;
        player.gold += q.reward;
        console.log(`Quest "${q.name}" completed! You earned ${q.reward} gold.`);
    } else if (q && q.completed) {
        console.log(`Quest "${q.name}" is already completed.`);
    } else {
        console.log(`Quest with ID ${questId} not found.`);
    }
}

completeQuest(1);

const showCompletedQuests = () => {
    const completedQuests = quests.filter(q => q.completed);
    if (completedQuests.length === 0) {
        console.log("No quests completed yet.");
    } else {
        completedQuests.forEach(q => {
            console.log(
                `
                Completed Tasks:
                Quest ID: ${q.id}
                Name: ${q.name}
                Reward: ${q.reward}
                `   
            );
        });
    }
}

showCompletedQuests();

const calculateTotalRewards = () => {
    const totalRewards = quests
        .filter(q => q.completed)
        .reduce((sum, q) => sum + q.reward, 0);
    console.log(`Total rewards from completed quests: ${totalRewards} gold.`);
}

calculateTotalRewards();

const levelUpPlayer = () => {
    const levelUpStats = player.map(stat => stat.sta + 5);
    player.level += 1;
    console.log(`Congratulations! You've leveled up to Level ${player.level}. Your stats have increased.`);
}

levelUpPlayer();

for (inven in player.inventory) {
    console.log(`Inventory Item: ${inven}`);
}