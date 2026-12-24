export let members = JSON.parse(localStorage.getItem('members')) || [];

export function formatName(name) {
  const trimmed = name.trim();
  if (!trimmed) return "";
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}


export function addMember(name){
    const cleanName = formatName(name);
    if(!cleanName || members.includes(cleanName)){
        return false
    }
    members.push(cleanName);
    localStorage.setItem('members', JSON.stringify(members));
    return true;
}

export function removeMember(name){
    members = members.filter((m) => m !== name);
    localStorage.setItem('members', JSON.stringify(members));

}