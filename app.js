
const alunos = [
{nome:"Marta", horario:"8h"},
{nome:"Pedro", horario:"8h"},
{nome:"Victor", horario:"8h"},
{nome:"Ana Carolina", horario:"8h"},
{nome:"Carolina", horario:"8h"},
{nome:"Rafael", horario:"8h"},
{nome:"Michele", horario:"8h"},
{nome:"Alan", horario:"8h"},
{nome:"Andre", horario:"8h"},
{nome:"Silvia", horario:"8h"},
{nome:"Michael", horario:"8h45"},
{nome:"Eloy", horario:"9h30"},
{nome:"Theo", horario:"9h30"},
{nome:"John", horario:"9h30"},
{nome:"Mariah", horario:"9h30"},
{nome:"Laura", horario:"9h30"},
{nome:"Laura Souza", horario:"9h30"},
{nome:"David Souza", horario:"9h30"},
{nome:"Beatriz", horario:"9h30"},
{nome:"Anthoni", horario:"9h30"},
{nome:"Sofia", horario:"9h30"}
];

function carregar(){
let tabela = document.getElementById("listaAlunos");
tabela.innerHTML="";

alunos.forEach((a,i)=>{

let linha = `
<tr>
<td>${a.nome}</td>
<td>${a.horario}</td>
<td>
<select id="p${i}">
<option value="">-</option>
<option value="P">✔</option>
<option value="F">✖</option>
</select>
</td>
</tr>
`;

tabela.innerHTML += linha;

});
}

function salvar(){

let data = document.getElementById("data").value;

if(!data){
alert("Escolha uma data");
return;
}

let registros = JSON.parse(localStorage.getItem("presenca") || "[]");

alunos.forEach((a,i)=>{

let valor = document.getElementById("p"+i).value;

if(valor){
registros.push({
data:data,
aluno:a.nome,
status:valor
});
}

});

localStorage.setItem("presenca", JSON.stringify(registros));

alert("Presença salva!");
}

function verRelatorio(){

let registros = JSON.parse(localStorage.getItem("presenca") || "[]");

let total = {};

registros.forEach(r=>{

if(!total[r.aluno]){
total[r.aluno] = {P:0,F:0};
}

total[r.aluno][r.status]++;

});

let html = "<h3>Relatório de Frequência</h3>";

for(let aluno in total){

let p = total[aluno].P;
let f = total[aluno].F;
let freq = Math.round((p/(p+f))*100);

html += `<p>${aluno} — ${freq}% presença</p>`;

}

document.getElementById("relatorio").innerHTML = html;

}

carregar();
