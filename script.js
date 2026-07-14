let last={};document.getElementById('image').onchange=e=>{let f=e.target.files[0];if(f){let r=new FileReader();r.onload=x=>{preview.src=x.target.result;preview.style.display='block'};r.readAsDataURL(f);}}
const db={
'battery':['E-Waste','Yes','Recycle at a battery collection point.','Contains hazardous chemicals.'],
'laptop':['E-Waste','Yes','Bring to an e-waste recycling point.','Contains valuable metals.'],
'charger':['E-Waste','Yes','Dispose at an e-waste bin.','Contains electronic components.'],
'phone':['E-Waste','Yes','Recycle at an e-waste collection point.','Contains batteries and circuit boards.']
};
function analyze(){
let item=document.getElementById('item').value.trim().toLowerCase();
let key=Object.keys(db).find(k=>item.includes(k));
let d=key?db[key]:['Unknown','Unknown','Please check with your local recycling authority.','Prototype database does not recognise this item.'];
last={Item:item||'Unknown',Classification:d[0],Recyclable:d[1],Disposal:d[2],Reason:d[3]};
result.innerHTML=`<h3>Analysis Result</h3><b>Item:</b> ${last.Item}<br><b>Classification:</b> ${last.Classification}<br><b>Recyclable:</b> ${last.Recyclable}<br><b>Disposal:</b> ${last.Disposal}<br><b>Reason:</b> ${last.Reason}<br><p><i>Prototype: In a real system, AI vision would identify the uploaded image automatically.</i></p>`;
dl.style.display='block';
}
function downloadCSV(){let csv='Field,Value\n';for(let k in last){csv+=k+','+last[k]+'\n';}let b=new Blob([csv],{type:'text/csv'});let a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='ewaste_result.csv';a.click();}
