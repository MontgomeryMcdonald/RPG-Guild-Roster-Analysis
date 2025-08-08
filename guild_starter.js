// Starter Data - DO NOT MODIFY THIS DATA DIRECTLY
const guildMembers = [
    { name: 'Kaelen', class: 'Mage', level: 60, exp: 55000, status: 'online' },
    { name: 'Lyra', class: 'Archer', level: 58, exp: 48000, status: 'offline' },
    { name: 'Arik', class: 'Warrior', level: 60, exp: 62000, status: 'online' },
    { name: 'Seraphina', class: 'Healer', level: 59, exp: 51000, status: 'online' },
    { name: 'Grom', class: 'Warrior', level: 60, exp: 59000, status: 'offline' },
    { name: 'Elara', class: 'Mage', level: 57, exp: 42000, status: 'offline' },
    { name: 'Jax', class: 'Archer', level: 60, exp: 65000, status: 'online' },
    { name: 'Milo', class: 'Healer', level: 56, exp: 39000, status: 'offline' }
];
let classCount = {}
let names = []

const reportOutput = document.getElementById('report-output');

// Function to append reports to the HTML
function appendReport(title, content) {
    const section = document.createElement('div');
    section.className = 'report-section';
    const h2 = document.createElement('h2');
    h2.textContent = title;
    const pre = document.createElement('pre');
    pre.textContent = content;
    section.appendChild(h2);
    section.appendChild(pre);
    reportOutput.appendChild(section);
}

// Your code goes here!

guildMembers.forEach(function(member){
    names.push(member.name)
})

appendReport("Guild Members", names)

function findArik(member){
    return member.name == "Arik"
}

function checkOnline(member){
    return member.status == "online"
}

function findMages(member){
    return member.class == "Mage"
}

let ArikData = guildMembers.find(findArik)

appendReport("Information for Arik: ", `Name: ${ArikData.name}, Class: ${ArikData.class}, Level: ${ArikData.level}, Exp: ${ArikData.exp}, Status: ${ArikData.status}`)

let isOnline = guildMembers.some(checkOnline)

appendReport("Any online members: ", isOnline)

let guildMages = guildMembers.filter(findMages)

console.log(guildMages)

appendReport("Mages: ", `${guildMages[0].name}, ${guildMages[0].class}, ${guildMages[0].level}, ${guildMages[0].exp}, ${guildMages[0].status} \n${guildMages[1].name}, ${guildMages[1].class}, ${guildMages[1].level}, ${guildMages[1].exp}, ${guildMages[1].status}`)


let newGuildMembers = guildMembers.map(function(member){
    return {...member, raidReady: true}
})
appendReport('Raid Readiness: ', JSON.stringify(newGuildMembers))

let everyoneMaxLevel = guildMembers.every(function(member){
    return member.level == 60
})

appendReport("Is everyone's level max?", everyoneMaxLevel)

let totalexp = 0
totalexp = guildMembers.reduce(function(total, member){
    return {exp: total.exp + member.exp}
}, {exp: 0})

console.log(totalexp.exp)

appendReport("total exp: ", totalexp.exp)

classCount = guildMembers.reduce(function(total, currentValue){
    if(currentValue.class == "Mage"){
        total.Mage++
        return total
    }else if(currentValue.class == "Archer"){
        total.Archer++
        return total
    }else if(currentValue.class == "Warrior"){
        total.Warrior++
        return total
    }else if(currentValue.class == "Healer"){
        total.Healer++
        return total
    }

}, {Mage: 0, Archer: 0, Warrior: 0, Healer: 0})

appendReport("Total of each Class", JSON.stringify(classCount))


let filteredLevel = guildMembers.filter(function(currentValue){
    return currentValue.level == 60 && currentValue.status
})

let MappedMembers = filteredLevel.map(function(value){

    return {name: value.name, level: value.level, exp: value.exp}
})

let SortedMembers = MappedMembers.sort(function(currentValue){
    return currentValue.exp
})

appendReport('Elite Guild Members: ', JSON.stringify(SortedMembers))