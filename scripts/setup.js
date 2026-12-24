import { addMember, members, removeMember } from "./data/members.js";

const memberForm = document.getElementById('member-form');
const formError = document.getElementById('setup-error');
const memberInput = document.getElementById('member-input');
const memberList = document.getElementById('member-list');
const startBtn = document.getElementById('start-btn');

function renderMemberList(){
    if(members.length === 0){
        memberList.innerHTML = '<li><span>No members added yet.</span></li>';
        return;
    }

    memberList.innerHTML = members.map((name) =>
        `<li>
            <span><strong>${name}</strong></span>
            <button type="button" class="btn btn-ghost" data-remove="${name}">Remove</button>
        </li>`
    ).join('');
}



memberForm.addEventListener('submit',(event) => {
    event.preventDefault();
    formError.hidden = true;

    const added = addMember(memberInput.value);
    if(!added){
        formError.innerText = 'Please enter a unique, non-empty name.'
        formError.hidden = false;
        return;
    }

    renderMemberList();
    memberForm.reset();
    memberInput.focus();
});

memberList.addEventListener('click', (event) => {
  const nameToRemove = event.target.dataset.remove;
  if (nameToRemove) {
    removeMember(nameToRemove);
    renderMemberList();
  }
});


startBtn.addEventListener('click',() => {
    formError.hidden = true;
    if(members.length < 2){
        formError.innerText = 'Add at least 2 members to split expenses.';
        formError.hidden = false;
        return;
    }

    window.location.href = 'splitter.html';

});

console.log(members);

renderMemberList();