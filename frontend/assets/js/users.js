// =============================
// ResolveX Users Management
// =============================

document.addEventListener("DOMContentLoaded", () => {

    const search = document.querySelector("input");
    const selects = document.querySelectorAll("select");

    const department = selects[0];
    const role = selects[1];
    const status = selects[2];

    const rows = document.querySelectorAll("tbody tr");

    function filterUsers(){

        const keyword = search.value.toLowerCase();

        rows.forEach(row=>{

            const name = row.cells[1].innerText.toLowerCase();
            const email = row.cells[2].innerText.toLowerCase();
            const dept = row.cells[3].innerText.toLowerCase();
            const userRole = row.cells[4].innerText.toLowerCase();
            const userStatus = row.cells[5].innerText.toLowerCase();

            const matchSearch =
                name.includes(keyword) ||
                email.includes(keyword);

            const matchDept =
                department.selectedIndex===0 ||
                dept.includes(department.value.toLowerCase());

            const matchRole =
                role.selectedIndex===0 ||
                userRole.includes(role.value.toLowerCase());

            const matchStatus =
                status.selectedIndex===0 ||
                userStatus.includes(status.value.toLowerCase());

            row.style.display =
            matchSearch &&
            matchDept &&
            matchRole &&
            matchStatus
            ? ""
            : "none";

        });

    }

    search.addEventListener("keyup",filterUsers);

    department.addEventListener("change",filterUsers);

    role.addEventListener("change",filterUsers);

    status.addEventListener("change",filterUsers);

    // VIEW USER

    document.querySelectorAll(".btn-info").forEach(btn=>{

        btn.onclick=function(){

            const row=this.closest("tr");

            alert(

`User Information

Name : ${row.cells[1].innerText}

Email : ${row.cells[2].innerText}

Department : ${row.cells[3].innerText}

Role : ${row.cells[4].innerText}

Status : ${row.cells[5].innerText}`

);

        }

    });

    // EDIT

    document.querySelectorAll(".btn-success").forEach(btn=>{

        btn.onclick=function(){

            alert("Edit User Feature");

        }

    });

    // DELETE

    document.querySelectorAll(".btn-danger").forEach(btn=>{

        btn.onclick=function(){

            if(confirm("Delete this user?")){

                this.closest("tr").remove();

            }

        }

    });

    // COUNTER ANIMATION

    document.querySelectorAll(".counter").forEach(counter=>{

        const target=parseInt(counter.innerText);

        counter.innerText=0;

        let current=0;

        const speed=25;

        const timer=setInterval(()=>{

            current+=Math.ceil(target/30);

            if(current>=target){

                current=target;

                clearInterval(timer);

            }

            counter.innerText=current;

        },speed);

    });

});