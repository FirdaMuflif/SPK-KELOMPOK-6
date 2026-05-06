// ================= LOGIN =================
if (document.getElementById("btnLogin")) {
    document.getElementById("btnLogin").onclick = function () {
        let u = user.value;
        let p = pass.value;

        if (u === "admin" && p === "123") {
            window.location.href = "dashboard.html";
        } else {
            error.innerText = "Login gagal!";
        }
    };
}

// ================= DASHBOARD =================
if (document.getElementById("btnTambah")) {

let data = [];
let chart;

// NAV
document.querySelectorAll("[data-page]").forEach(el=>{
    el.onclick=()=>{
        document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
        document.getElementById(el.dataset.page).classList.add("active");
    };
});

// LOGOUT
logout.onclick=()=> window.location.href="login.html";

// TAMBAH
btnTambah.onclick=()=>{
    let d={
        nama:nama.value,
        c1:+c1.value,
        c2:+c2.value,
        c3:+c3.value
    };
    data.push(d);
    render();
};

// RENDER
function render(){
    tabel.innerHTML="";
    data.forEach((d,i)=>{
        tabel.innerHTML+=`
        <tr>
            <td>${d.nama}</td>
            <td>${d.c1}</td>
            <td>${d.c2}</td>
            <td>${d.c3}</td>
            <td>
                <button onclick="editData(${i})">Edit</button>
                <button onclick="hapusData(${i})">Delete</button>
            </td>
        </tr>`;
    });
    totalData.innerText=data.length;
}

// EDIT
window.editData=(i)=>{
    let d=data[i];
    nama.value=d.nama;
    c1.value=d.c1;
    c2.value=d.c2;
    c3.value=d.c3;
    data.splice(i,1);
};

// DELETE
window.hapusData=(i)=>{
    data.splice(i,1);
    render();
};

// HITUNG
btnHitung.onclick=()=>{
    let w=[0.4,0.3,0.3];

    let max1=Math.max(...data.map(d=>d.c1));
    let max2=Math.max(...data.map(d=>d.c2));
    let max3=Math.max(...data.map(d=>d.c3));

    let hasil=data.map(d=>{
        let skor=(d.c1/max1)*w[0]+(d.c2/max2)*w[1]+(d.c3/max3)*w[2];
        return {nama:d.nama, skor};
    });

    hasil.sort((a,b)=>b.skor-a.skor);

    best.innerText=hasil[0]?.nama||"-";

    ranking.innerHTML="<ol>"+hasil.map(h=>`<li>${h.nama} (${h.skor.toFixed(3)})</li>`).join("")+"</ol>";

    if(chart) chart.destroy();

    chart=new Chart(document.getElementById("chart"),{
        type:'bar',
        data:{
            labels:hasil.map(h=>h.nama),
            datasets:[{label:'Nilai',data:hasil.map(h=>h.skor)}]
        }
    });
};

}