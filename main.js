let notes = JSON.parse(localStorage.getItem("notes")) || [];

const noteText=document.getElementById("noteText");
const notesList= document.getElementById("notesList");
const noteTitle= document.getElementById("noteTitle");
const saveBtn=document.getElementById("saveBtn");
const editIdx= document.getElementById("editIndex");

function displayNotes(){
  notesList.innerHTML="";

 notes.forEach(( note ,i) => {

  notesList.innerHTML +=`
  <div class="col-md-4">
  <div class="note-card ${note.colors}">
  <div class="note-actions">
  <i class= "bi bi-pencil-square" onclick="editNote(${i})"></i>
  <i class= "bi bi-trash" onclick="deleteNote(${i})"></i>
  </div>
  <h6>${note.title}</h6>
  <p>${note.text}</p>
  </div>
  </div>
  `;
  
 });
}

saveBtn.addEventListener("click",() =>{
  const title= noteTitle.value.trim();
  const text = noteText.value.trim();
  if(!text || !title) return alert("Please fill the Fileds")

  const colors= ["bg-yellow","bg-red","bg-blue"];
  const random = colors[Math.floor(Math.random() * colors.length)]
  const idx = editIdx.value;

  if( idx === ""){
    notes.push({title,text,colors:random});
  }else{
    notes[idx]= {title,text,colors:random}
  }
  localStorage.setItem("notes",JSON.stringify(notes));

  noteText.value="";
  noteTitle.value="";
  editIdx.value="";
  document.querySelector(".btn-close").click();
  displayNotes();

});


function editNote(i){
 noteTitle.value = notes[i].title;
noteText.value = notes[i].text;
  editIdx.value  = i;

  document.getElementById("modalTitle").innerText= "Edit Notes";
  new  bootstrap.Modal(document.getElementById("noteModal")).show();
}

function deleteNote(i){
  notes.splice(i,1);
  localStorage.setItem("notes",JSON.stringify(notes));
  displayNotes();
}

displayNotes();
