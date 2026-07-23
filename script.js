function saveData() {
    const name = document.getElementById("name").value;
    const salary = document.getElementById("salary").value;
    const pass = document.getElementById("pass").value;

    fetch("http://localhost:3000/save", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name: name, salary: salary, password: pass })
    })
    .then(response => response.text())
    .then(data => {
        alert(data);
    })
    .catch(err => console.log(err));
}
