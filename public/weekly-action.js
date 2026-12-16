// The planner is the only local view. Commitments are owned by My Group.
let actionMode='planner';
function activeWeeklyAction(week){const candidates=[...weeklyTasks(week),...Array.from({length:7},(_,i)=>tasks(add(week,i))).flat()];return candidates.find(t=>t.weeklyActionKey===week)}
// The main view tabs are part of the shared top bar in index.html.
function renderWeeklyAction(){$('.workspace').style.display='';$('.toolbar').style.display='';$('#new').hidden=false}
$('#plannermode').onclick=e=>{e.preventDefault();render()};
const renderBeforeWeeklyAction=render;render=()=>{renderBeforeWeeklyAction();renderWeeklyAction()};render();
