const ROWS = 5, COLS = 5;

let grid = [];
let itemGrid = [];
let lastRow = -1, lastCol = -1;
let usedSlots = 0;

/* INIT */
function initialize() {
  grid = Array.from({length: ROWS}, () => Array(COLS).fill(0));
  itemGrid = Array.from({length: ROWS}, () => Array(COLS).fill(0));
  usedSlots = 0;
}

/* BFS SLOT FINDER */
function bfs(isHeavy, isHigh) {
  const dr = [-1,1,0,0];
  const dc = [0,0,-1,1];
  const vis = Array.from({length: ROWS}, () => Array(COLS).fill(false));
  const q = [];

  if (isHigh) {
    q.push([0,0]);
    vis[0][0] = true;
  } else {
    for (let r=0;r<ROWS;r++){
      for (let c=0;c<COLS;c++){
        if (r===0||c===0||r===ROWS-1||c===COLS-1){
          q.push([r,c]);
          vis[r][c]=true;
        }
      }
    }
  }

  while(q.length){
    let [r,c] = q.shift();

    if (grid[r][c]===0 && !(isHeavy && r<2)) return [r,c];

    for(let i=0;i<4;i++){
      let nr=r+dr[i], nc=c+dc[i];
      if(nr>=0 && nc>=0 && nr<ROWS && nc<COLS && !vis[nr][nc]){
        vis[nr][nc]=true;
        q.push([nr,nc]);
      }
    }
  }
  return [-1,-1];
}

/* ADD ITEM */
function addItem(weight, priority) {
  const [r,c] = bfs(weight===2, priority===2);
  if(r===-1) return false;

  grid[r][c]=1;
  itemGrid[r][c]={weight,priority};

  lastRow=r; lastCol=c;
  usedSlots++;
  return true;
}

/* RENDER GRID */
function render(newR=-1,newC=-1){
  const root=document.getElementById("gridRoot");
  root.innerHTML="";

  for(let r=0;r<ROWS;r++){
    const row=document.createElement("div");
    row.className="grid-row";

    for(let c=0;c<COLS;c++){
      const cell=document.createElement("div");
      cell.className="cell";

      if(grid[r][c]===0){
        cell.classList.add("empty");
      } else {
        let {weight,priority} = itemGrid[r][c];

        cell.classList.add(["light","medium","heavy"][weight]);

        if(priority===2) cell.classList.add("high-p");
        if(r===newR && c===newC) cell.classList.add("new");

        cell.innerHTML = `
          <div class="coord">[${r},${c}]</div>
          <div class="icon">${["🪶","📦","🏋️"][weight]}</div>
          <div class="cell-label">${["LOW","MED","HIGH"][priority]}</div>
        `;
      }

      row.appendChild(cell);
    }
    root.appendChild(row);
  }

  document.getElementById("capBar").style.width = (usedSlots/25*100)+"%";
  document.getElementById("capLabel").innerText = `${usedSlots} / 25 slots used`;
}

/* STATUS */
function showStatus(msg, err=false){
  const el=document.getElementById("status");
  el.innerText=msg;
  el.style.color = err ? "red" : "#00ff9d";
}

/* LOG */
function log(name,w,p,r,c,ok){
  const log=document.getElementById("log");
  const e=document.createElement("div");
  e.className="entry";

  if(ok){
    e.innerText=`${name} → [${r},${c}] (${["L","M","H"][w]})`;
  } else {
    e.innerText=`${name} FAILED`;
  }

  log.prepend(e);
}

/* EVENTS */
document.getElementById("submitBtn").onclick=()=>{
  const name=document.getElementById("itemName").value || "Item";
  const w=parseInt(document.querySelector('input[name="weight"]:checked').value);
  const p=parseInt(document.querySelector('input[name="priority"]:checked').value);

  let ok=addItem(w,p);

  if(ok){
    render(lastRow,lastCol);
    showStatus(`Placed at [${lastRow},${lastCol}]`);
    log(name,w,p,lastRow,lastCol,true);
  } else {
    showStatus("Warehouse Full",true);
  }

  document.getElementById("itemName").value="";
};

document.getElementById("resetBtn").onclick=()=>{
  initialize();
  render();
  document.getElementById("log").innerHTML="";
  showStatus("Reset done");
};

/* START */
initialize();
render();