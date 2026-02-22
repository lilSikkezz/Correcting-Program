  async function getData(){
    const response = await fetch('tasks.json');
    const data = await response.json();
    return data;
  }
  async function updateUser(id,newData){
    const data = await getData()
    const filtrareUtilizatori = data.filter(n=>n.id &&  n.name && typeof n.name === "string"&&n.name.length > 0&&
  typeof n.age === "number"&& n.age >= 0 &&
 typeof n.active === "boolean")
  const gasireUtilizator = filtrareUtilizatori.find(n=> n.id === id);
  if(typeof newData.name === "string"){
newData.name = newData.name.trim();
newData.name = newData.name.toLowerCase();
newData.name = newData.name[0].toUpperCase() + newData.name.slice(1)}
if(newData.age !== undefined) {
  newData.age = Number(newData.age);
}
for(const key in newData){
  if(newData[key] !== undefined){
    gasireUtilizator[key] = newData[key];
  }
}
if(typeof newData.age === "number"|| typeof newData.name === "string"
){
return gasireUtilizator;
  }
  else{
    return{
      Error: "Proprietati invalide utilizator"
    }
  }
  }
  updateUser(1,{ name: " elizAbeta" }).then(result=> console.log(result));