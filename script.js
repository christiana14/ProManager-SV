/* --- ESTADO GLOBAL --- */
let data = {
    companyName: "Servicios Tecnológicos SV",
    collaborators: [],
    projects: [],
    events: [] // Eventos sueltos (Reuniones, recordatorios)
};

let currentProjectId = null;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();

/* --- INICIALIZACIÓN --- */
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    renderCollaborators();
    renderDashboard();
    updateCompanyDisplay();
});

/* --- PERSISTENCIA & DB --- */
function saveData() {
    localStorage.setItem('sv_manager_db', JSON.stringify(data));
    renderDashboard(); 
    updateCompanyDisplay();
}

function loadData() {
    const stored = localStorage.getItem('sv_manager_db');
    if (stored) {
        data = JSON.parse(stored);
        if(!data.events) data.events = []; // Retrocompatibilidad
    }
}

// EXPORTAR DB (Descargar JSON)
function exportDatabase() {
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `Backup_SVManager_${new Date().toISOString().slice(0,10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// IMPORTAR DB (Cargar JSON)
function importDatabase(input) {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const importedData = JSON.parse(e.target.result);
            if(confirm('Esto reemplazará todos tus datos actuales con los del archivo. ¿Continuar?')) {
                data = importedData;
                saveData();
                location.reload();
            }
        } catch (err) {
            alert("Error al leer el archivo. Asegúrate que sea un backup válido.");
        }
    };
    reader.readAsText(file);
}


/* --- COLABORADORES --- */
function renderCollaborators() {
    const list = document.getElementById('collabListUI');
    const select = document.getElementById('input-p-leader');
    const msg = document.getElementById('no-collab-msg');
    
    list.innerHTML = '';
    select.innerHTML = '<option value="">Seleccionar...</option>';

    if(data.collaborators.length === 0) {
        msg.style.display = 'block';
    } else {
        msg.style.display = 'none';
        data.collaborators.forEach((c, index) => {
            list.innerHTML += `<li><span><i class="fas fa-user-circle"></i> ${c}</span><i class="fas fa-trash-alt btn-del-collab" onclick="deleteCollaborator(${index})"></i></li>`;
            select.innerHTML += `<option value="${c}">${c}</option>`;
        });
    }
}

function handleAddCollaborator() {
    const input = document.getElementById('newCollabInput');
    const name = input.value.trim();
    if(name) {
        data.collaborators.push(name);
        input.value = '';
        saveData();
        renderCollaborators();
    }
}

function deleteCollaborator(index) {
    if(confirm('¿Eliminar colaborador?')) {
        data.collaborators.splice(index, 1);
        saveData();
        renderCollaborators();
    }
}

/* --- NAVEGACIÓN --- */
function router(view) {
    const views = ['view-dashboard', 'view-detail', 'view-calendar', 'view-settings'];
    const navs = ['nav-dashboard', 'nav-calendar', 'nav-settings'];
    
    views.forEach(v => document.getElementById(v).style.display = 'none');
    navs.forEach(n => document.getElementById(n).classList.remove('active'));

    if(view === 'dashboard') {
        document.getElementById('view-dashboard').style.display = 'block';
        document.getElementById('nav-dashboard').classList.add('active');
        renderDashboard();
    } else if (view === 'detail') {
        document.getElementById('view-detail').style.display = 'block';
    } else if (view === 'calendar') {
        document.getElementById('view-calendar').style.display = 'block';
        document.getElementById('nav-calendar').classList.add('active');
        renderCalendar();
    } else if (view === 'settings') {
        document.getElementById('view-settings').style.display = 'block';
        document.getElementById('nav-settings').classList.add('active');
        document.getElementById('setting-company-name').value = data.companyName;
    }
}

/* --- DASHBOARD --- */
function renderDashboard() {
    const grid = document.getElementById('projects-grid');
    const emptyState = document.getElementById('empty-state');
    grid.innerHTML = '';
    
    let totalTasks = 0, completedTasks = 0, delayedTasks = 0;

    if (data.projects.length === 0) {
        emptyState.style.display = 'block';
        grid.style.display = 'none';
    } else {
        emptyState.style.display = 'none';
        grid.style.display = 'grid';

        data.projects.forEach(p => {
            const pTotal = p.tasks.length;
            const pComp = p.tasks.filter(t => t.status === 'complete').length;
            const pDelay = p.tasks.filter(t => t.status === 'delayed').length;
            
            totalTasks += pTotal;
            completedTasks += pComp;
            delayedTasks += pDelay;
            const progress = pTotal === 0 ? 0 : Math.round((pComp / pTotal) * 100);
            
            let statusBadge = '<span class="status-badge bg-active">En Proceso</span>';
            if (pDelay > 0) statusBadge = '<span class="status-badge bg-late">Atención</span>';
            if (progress === 100 && pTotal > 0) statusBadge = '<span class="status-badge bg-ok">Completado</span>';

            const card = document.createElement('div');
            card.className = 'project-card';
            card.onclick = () => openProjectDetail(p.id);
            card.innerHTML = `
                <div class="card-header">${statusBadge}<i class="fas fa-chevron-right" style="color:#cbd5e1; font-size:0.8rem"></i></div>
                <h3 style="font-size:1rem; margin-bottom:5px;">${p.name}</h3>
                <p style="color:#6b7280; font-size:0.85rem; margin-bottom:15px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${p.desc}</p>
                <div class="progress-track"><div class="progress-fill" style="width: ${progress}%"></div></div>
                <div style="display:flex; justify-content:space-between; font-size:0.75rem; font-weight:600; color:#4b5563;">
                    <span>${progress}%</span><span><i class="fas fa-user-circle"></i> ${p.leader}</span>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    document.getElementById('kpi-total').innerText = data.projects.length;
    document.getElementById('kpi-delayed').innerText = delayedTasks;
    const globalComp = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
    document.getElementById('kpi-compliance').innerText = globalComp + "%";
}

/* --- CALENDARIO (MEJORADO) --- */
function changeMonth(step) {
    currentMonth += step;
    if(currentMonth > 11) { currentMonth = 0; currentYear++; }
    if(currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar();
}

function renderCalendar() {
    const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    document.getElementById('calendar-month-year').innerText = `${monthNames[currentMonth]} ${currentYear}`;
    
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';

    for(let i=0; i<firstDay; i++) grid.innerHTML += `<div class="calendar-day day-empty"></div>`;

    for(let day=1; day<=daysInMonth; day++) {
        const dateStr = `${currentYear}-${String(currentMonth+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
        let eventsHTML = '';
        
        // 1. Tareas de Proyecto
        data.projects.forEach(p => {
            p.tasks.forEach(t => {
                if(t.start && t.end && dateStr >= t.start && dateStr <= t.end) {
                    eventsHTML += `<div class="task-card-small task-${t.status}" title="Proyecto: ${p.name}">${t.name}</div>`;
                }
            });
        });

        // 2. Eventos Sueltos (Reuniones/Personal)
        if(data.events) {
            data.events.forEach(e => {
                 if(e.start && e.end && dateStr >= e.start && dateStr <= e.end) {
                    const typeClass = e.type === 'meeting' ? 'event-meeting' : 'event-reminder';
                    const icon = e.type === 'meeting' ? '👥' : '📌';
                    eventsHTML += `<div class="task-card-small ${typeClass}" title="${e.type}">${icon} ${e.name}</div>`;
                }
            });
        }

        grid.innerHTML += `<div class="calendar-day" onclick="openCalendarModal('${dateStr}')"><span class="day-number">${day}</span>${eventsHTML}</div>`;
    }
}

// LOGICA MODAL CALENDARIO
function openCalendarModal(dateStr) {
    const modal = document.getElementById('modal-cal-task');
    modal.style.display = 'flex';
    
    // Resetear formulario
    document.getElementById('cal-task-name').value = '';
    document.getElementById('cal-task-start').value = dateStr;
    document.getElementById('cal-task-end').value = dateStr;
    
    // Checkbox Proyecto: Desmarcado por defecto para permitir tareas rápidas
    const chk = document.getElementById('cal-is-project');
    chk.checked = false;
    toggleProjectFields();

    // Llenar selects si existen
    const projSelect = document.getElementById('cal-task-project');
    projSelect.innerHTML = '';
    data.projects.forEach(p => projSelect.innerHTML += `<option value="${p.id}">${p.name}</option>`);

    const respSelect = document.getElementById('cal-task-resp');
    respSelect.innerHTML = '<option value="">Sin Asignar</option>';
    data.collaborators.forEach(c => respSelect.innerHTML += `<option value="${c}">${c}</option>`);

    document.getElementById('cal-task-name').focus();
}

function toggleProjectFields() {
    const isProject = document.getElementById('cal-is-project').checked;
    document.getElementById('project-fields').style.display = isProject ? 'block' : 'none';
    document.getElementById('personal-fields').style.display = isProject ? 'none' : 'block';
}

function submitTaskFromCalendar() {
    const name = document.getElementById('cal-task-name').value;
    const start = document.getElementById('cal-task-start').value;
    const end = document.getElementById('cal-task-end').value;
    const isProject = document.getElementById('cal-is-project').checked;

    if(!name) return alert("Nombre requerido");

    if (isProject) {
        // Guardar como Tarea de Proyecto
        const projectId = document.getElementById('cal-task-project').value;
        const resp = document.getElementById('cal-task-resp').value;
        const status = document.getElementById('cal-task-status').value;
        
        const project = data.projects.find(p => p.id == projectId);
        if(!project) return alert("Debes seleccionar un proyecto válido (o crea uno primero).");
        
        project.tasks.push({ name, resp: resp || "Sin Asignar", start, end, status });
    } else {
        // Guardar como Evento Suelto
        const type = document.getElementById('cal-event-type').value;
        data.events.push({ id: Date.now(), name, type, start, end });
    }

    saveData();
    closeModal('modal-cal-task');
    renderCalendar();
}

/* --- OTROS --- */
function updateCompanyDisplay() { if(data.companyName) document.querySelector('.brand-text span:first-child').innerText = data.companyName; }
function saveSettings() {
    const newName = document.getElementById('setting-company-name').value;
    if(newName) { data.companyName = newName; saveData(); alert('Guardado.'); }
}
function resetSystem() {
    if(confirm('PELIGRO: Se borrará TODO. ¿Seguro?')) { localStorage.removeItem('sv_manager_db'); location.reload(); }
}

function openModal(id) { document.getElementById(id).style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

function submitNewProject() {
    const name = document.getElementById('input-p-name').value;
    const desc = document.getElementById('input-p-desc').value;
    const leader = document.getElementById('input-p-leader').value;
    const date = document.getElementById('input-p-date').value;
    if(!name) return alert("Nombre obligatorio");
    data.projects.push({ id: Date.now(), name, desc: desc || "-", leader: leader || "-", deadline: date || "-", tasks: [] });
    saveData(); closeModal('modal-project');
}

function openProjectDetail(id) {
    currentProjectId = id;
    const p = data.projects.find(x => x.id === id);
    if(!p) return;
    document.getElementById('detail-title').innerText = p.name;
    document.getElementById('detail-desc').innerText = p.desc;
    document.getElementById('detail-leader').innerText = p.leader;
    document.getElementById('detail-deadline').innerText = p.deadline;
    renderTasksTable();
    router('detail');
}

function renderTasksTable() {
    const p = data.projects.find(x => x.id === currentProjectId);
    const tbody = document.getElementById('tasks-tbody');
    tbody.innerHTML = '';
    let collabOptions = '<option value="">--</option>';
    data.collaborators.forEach(c => collabOptions += `<option value="${c}">${c}</option>`);

    p.tasks.forEach((t, index) => {
        let days = (t.start && t.end) ? Math.max(0, Math.ceil((new Date(t.end) - new Date(t.start)) / (1000 * 3600 * 24))) : 0;
        let currentOptions = collabOptions.replace(`value="${t.resp}"`, `value="${t.resp}" selected`);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><input type="text" class="table-input" value="${t.name}" onchange="updateTask(${index}, 'name', this.value)"></td>
            <td><select class="table-input" onchange="updateTask(${index}, 'resp', this.value)">${currentOptions}</select></td>
            <td><input type="date" class="table-input" value="${t.start}" onchange="updateTask(${index}, 'start', this.value)"></td>
            <td><input type="date" class="table-input" value="${t.end}" onchange="updateTask(${index}, 'end', this.value)"></td>
            <td class="text-center font-bold" style="font-size:0.8rem">${days}</td>
            <td><select class="select-status st-${t.status}" onchange="updateStatus(this, ${index})"><option value="pending" ${t.status==='pending'?'selected':''}>Pendiente</option><option value="progress" ${t.status==='progress'?'selected':''}>En Curso</option><option value="complete" ${t.status==='complete'?'selected':''}>Completo</option><option value="delayed" ${t.status==='delayed'?'selected':''}>Atrasado</option></select></td>
            <td style="text-align:center;"><i class="fas fa-trash-alt" style="color:#ef4444; cursor:pointer;" onclick="deleteTask(${index})"></i></td>
        `;
        tbody.appendChild(tr);
    });
}

function updateTask(index, field, value) {
    data.projects.find(x => x.id === currentProjectId).tasks[index][field] = value;
    saveData();
    if(field==='start'||field==='end') renderTasksTable();
}
function updateStatus(elem, index) {
    elem.className = `select-status st-${elem.value}`;
    data.projects.find(x => x.id === currentProjectId).tasks[index].status = elem.value;
    saveData();
}
function addNewTask() {
    data.projects.find(x => x.id === currentProjectId).tasks.push({ name: "", resp: "", start: "", end: "", status: "pending" });
    saveData(); renderTasksTable();
}
function deleteTask(index) {
    if(confirm('¿Borrar?')) {
        data.projects.find(x => x.id === currentProjectId).tasks.splice(index, 1);
        saveData(); renderTasksTable();
    }
}
function deleteCurrentProject() {
    if(confirm('¿Eliminar proyecto?')) {
        data.projects = data.projects.filter(p => p.id !== currentProjectId);
        saveData(); router('dashboard');
    }
}
function exportPDF() {
    const opt = { margin: 0.3, filename: `Plan_${Date.now()}.pdf`, image: { type: 'jpeg', quality: 0.98 }, html2canvas: { scale: 2 }, jsPDF: { unit: 'in', format: 'letter', orientation: 'landscape' } };
    html2pdf().set(opt).from(document.getElementById('pdf-content')).save();
}