const exerciseSelect = document.getElementById('exerciseSelect');
const codeEditor = document.getElementById('codeEditor');
const runBtn = document.getElementById('runBtn');
const testBtn = document.getElementById('testBtn');
const hintBtn = document.getElementById('hintBtn');
const output = document.getElementById('output');
const suggestion = document.getElementById('suggestion');

async function fetchExercises(){
  try{
    const res = await fetch('/exercises');
    const ex = await res.json();
    exerciseSelect.innerHTML = '';
    ex.forEach(e=>{
      const opt = document.createElement('option');
      opt.value = e.id; opt.textContent = e.title;
      exerciseSelect.appendChild(opt);
    });
  }catch(err){
    console.warn('Could not load exercises', err);
    exerciseSelect.innerHTML = '<option>rev_str</option>';
  }
}

async function runCode(){
  output.textContent = 'Running...';
  try{
    const res = await fetch('/run',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:codeEditor.value, exercise_id: exerciseSelect.value})});
    const j = await res.json();
    output.textContent = JSON.stringify(j,null,2);
  }catch(e){
    output.textContent = 'Error calling backend: '+e;
  }
}

async function requestHint(){
  suggestion.textContent = 'Thinking...';
  try{
    const res = await fetch('/debug',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:codeEditor.value, exercise_id: exerciseSelect.value})});
    const j = await res.json();
    suggestion.textContent = JSON.stringify(j.suggestion || j,null,2);
  }catch(e){
    suggestion.textContent = 'Error: '+e;
  }
}

runBtn.addEventListener('click', runCode);
testBtn.addEventListener('click', runCode);
hintBtn.addEventListener('click', requestHint);

// init
fetchExercises();